#!/usr/bin/env node
// Render script.json to one episode with the ElevenLabs Text to Dialogue API (eleven_v3).
//
//   ELEVENLABS_API_KEY=... node render.mjs <episode-dir> <SPEAKER>=<voice_id>... [--dry-run]
//     [--seed=<n>] [--max-pause=<seconds>] [--tempo=<factor>] [--language=<code>]
//
// Why it works this way (sources in the skill's references/audio-seams.md):
// - Dialogue requests stay under 1,900 characters: ElevenLabs says longer ones can end early.
// - v3 rejects every continuity field (previous_text, future_text, request ids) and ignores
//   speed. So each request gets the same seed and stability, and repeats the previous
//   request's last turn as context; that turn is cut back out with the returned timestamps.
// - Requests break at segment starts ("segment" on a turn) so a seam lands on a topic change.
// - Parts come back as raw PCM, get their silences capped, levels matched and are joined
//   with one fixed gap. v3 has no speed setting, so --tempo speeds the whole episode up
//   without changing pitch (WSOLA, the same family as ffmpeg's atempo).
//   Output is episode.wav, plus episode.mp3 when ffmpeg is on the PATH.
// A part already on disk is not requested again, so a failed run resumes without paying twice.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_REQUEST_CHARACTERS = 1900;
const SAMPLE_RATE = 24000;
const FRAME = SAMPLE_RATE / 100; // 10 ms
const JOIN_GAP_SECONDS = 0.3;
const MAX_PART_GAIN_DB = 3;

const [episodeDirectory, ...rest] = process.argv.slice(2);
const flag = (name, fallback) => {
	const found = rest.find((argument) => argument.startsWith(`--${name}=`));
	return found ? Number(found.split('=')[1]) : fallback;
};
const dryRun = rest.includes('--dry-run');
const seed = flag('seed', 20260924);
const maxPause = flag('max-pause', 0.35);
const tempo = flag('tempo', 1.1);
const language = rest.find((argument) => argument.startsWith('--language='))?.split('=')[1] ?? 'en';
const voices = Object.fromEntries(
	rest.filter((argument) => !argument.startsWith('--') && argument.includes('=')).map((pair) => pair.split('='))
);

const turns = JSON.parse(readFileSync(join(episodeDirectory, 'script.json'), 'utf8'));
const missing = [...new Set(turns.map((turn) => turn.speaker))].filter((speaker) => !voices[speaker]);
if (missing.length) throw new Error(`No voice for ${missing.join(', ')}. Pass SPEAKER=<voice_id>.`);

// Pack whole segments into requests; only a segment too long for one request is split inside.
const segments = [];
for (const turn of turns) {
	if (turn.segment || !segments.length) segments.push({ name: turn.segment ?? 'start', turns: [] });
	segments.at(-1).turns.push(turn);
}
const size = (list) => list.reduce((sum, turn) => sum + turn.text.length, 0);
const parts = [{ names: [], turns: [] }];
for (const segment of segments) {
	const context = parts.at(-1).turns.at(-1)?.text.length ?? 0;
	if (parts.at(-1).turns.length && size(parts.at(-1).turns) + size(segment.turns) + context > MAX_REQUEST_CHARACTERS) {
		parts.push({ names: [], turns: [] });
	}
	parts.at(-1).names.push(segment.name);
	for (const turn of segment.turns) {
		if (parts.at(-1).turns.length && size(parts.at(-1).turns) + turn.text.length + context > MAX_REQUEST_CHARACTERS) {
			parts.push({ names: [`${segment.name} (cont.)`], turns: [] });
		}
		parts.at(-1).turns.push(turn);
	}
}
for (const [index, part] of parts.entries()) part.context = index ? parts[index - 1].turns.at(-1) : null;

const billed = parts.reduce((sum, part) => sum + size(part.turns) + (part.context?.text.length ?? 0), 0);
console.log(`${turns.length} turns, ${size(turns)} characters, ${parts.length} requests, at most ${billed} credits`);
for (const [index, part] of parts.entries()) {
	console.log(`  part ${index + 1}: ${size(part.turns)} characters (+${part.context?.text.length ?? 0} context) ${part.names.join(', ')}`);
}
if (dryRun) process.exit(0);

const key = process.env.ELEVENLABS_API_KEY;
let credits = 0;
const audio = [];
for (const [index, part] of parts.entries()) {
	const file = join(episodeDirectory, `part-${index + 1}.json`);
	if (!existsSync(file)) {
		if (!key) throw new Error('Set ELEVENLABS_API_KEY.');
		const inputs = [part.context, ...part.turns].filter(Boolean);
		const response = await fetch(
			`https://api.elevenlabs.io/v1/text-to-dialogue/with-timestamps?output_format=pcm_${SAMPLE_RATE}`,
			{
				method: 'POST',
				headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
				body: JSON.stringify({
					model_id: 'eleven_v3',
					language_code: language,
					seed,
					settings: { stability: 0.5 },
					inputs: inputs.map((turn) => ({ text: turn.text, voice_id: voices[turn.speaker] }))
				})
			}
		);
		if (!response.ok) throw new Error(`Part ${index + 1}: ${response.status} ${await response.text()}`);
		const body = await response.json();
		const cost = Number(response.headers.get('character-cost') ?? 0);
		writeFileSync(
			file,
			JSON.stringify({ cost, context: Boolean(part.context), segments: body.voice_segments, audio: body.audio_base64 })
		);
		console.log(`part ${index + 1}/${parts.length} done, ${cost} credits`);
	}
	const saved = JSON.parse(readFileSync(file, 'utf8'));
	credits += saved.cost;
	const buffer = Buffer.from(saved.audio, 'base64');
	let samples = new Float32Array(buffer.length / 2).map((_, i) => buffer.readInt16LE(i * 2) / 32768);
	if (saved.context) {
		// The timestamp can land a little before the end of the context turn. Cut 150 ms
		// before the first loud onset after it (loud after 50 ms of quieter sound), so the
		// tail of the context turn never leaks in and the next turn keeps its breath.
		const boundary = Math.floor(saved.segments.find((segment) => segment.dialogue_input_index > 0).start_time_seconds * 100);
		const loudness = speechLevel(samples) * 0.1; // 20 dB under speech
		const loud = frameLevels(samples).map((level) => level >= loudness);
		let onset = boundary;
		while (onset < loud.length && !(loud[onset] && loud.slice(onset - 5, onset).every((value) => !value))) onset++;
		samples = samples.subarray(Math.max(boundary, onset - 15) * FRAME);
	}
	audio.push(capPauses(trimEdges(samples)));
}

// Match each part's speech level to the episode's median, within a small range so a
// deliberately quiet part is not pumped up.
const levels = audio.map(speechLevel);
const target = [...levels].sort((a, b) => a - b)[Math.floor(levels.length / 2)];
const limit = 10 ** (MAX_PART_GAIN_DB / 20);
const gap = new Float32Array(Math.round(JOIN_GAP_SECONDS * SAMPLE_RATE));
const pieces = audio.flatMap((samples, index) => {
	const gain = Math.min(limit, Math.max(1 / limit, target / levels[index]));
	return index ? [gap, fade(samples.map((sample) => sample * gain))] : [fade(samples.map((sample) => sample * gain))];
});
const joined = new Float32Array(pieces.reduce((sum, piece) => sum + piece.length, 0));
let offset = 0;
for (const piece of pieces) {
	joined.set(piece, offset);
	offset += piece.length;
}
const episode = tempo === 1 ? joined : stretch(joined, tempo);
const peak = episode.reduce((max, sample) => Math.max(max, Math.abs(sample)), 0);
const scale = 0.89 / peak; // peak at -1 dBFS

const wav = Buffer.alloc(44 + episode.length * 2);
wav.write('RIFF', 0);
wav.writeUInt32LE(36 + episode.length * 2, 4);
wav.write('WAVEfmt ', 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(1, 22);
wav.writeUInt32LE(SAMPLE_RATE, 24);
wav.writeUInt32LE(SAMPLE_RATE * 2, 28);
wav.writeUInt16LE(2, 32);
wav.writeUInt16LE(16, 34);
wav.write('data', 36);
wav.writeUInt32LE(episode.length * 2, 40);
episode.forEach((sample, i) => wav.writeInt16LE(Math.round(Math.max(-1, Math.min(1, sample * scale)) * 32767), 44 + i * 2));
const wavFile = join(episodeDirectory, 'episode.wav');
writeFileSync(wavFile, wav);
console.log(`wrote ${wavFile}: ${(episode.length / SAMPLE_RATE / 60).toFixed(1)} minutes, ${credits} credits billed`);

if (spawnSync('ffmpeg', ['-version']).status === 0) {
	const mp3 = join(episodeDirectory, 'episode.mp3');
	spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', wavFile, '-b:a', '128k', mp3], { stdio: 'inherit' });
	console.log(`wrote ${mp3}`);
}

function frameLevels(samples) {
	const levels = [];
	for (let start = 0; start + FRAME <= samples.length; start += FRAME) {
		let sum = 0;
		for (let i = start; i < start + FRAME; i++) sum += samples[i] * samples[i];
		levels.push(Math.sqrt(sum / FRAME));
	}
	return levels;
}

function speechLevel(samples) {
	const sorted = frameLevels(samples).sort((a, b) => a - b);
	return sorted[Math.floor(sorted.length * 0.95)] || 1e-6;
}

// A frame is silent when it sits 35 dB under the part's speech level: breaths and
// laughs stay, dead air goes.
function silentFrames(samples) {
	const threshold = speechLevel(samples) * 10 ** (-35 / 20);
	return frameLevels(samples).map((level) => level < threshold);
}

function trimEdges(samples) {
	const silent = silentFrames(samples);
	const first = silent.indexOf(false);
	const last = silent.lastIndexOf(false);
	if (first < 0) return samples;
	return samples.subarray(Math.max(0, first - 4) * FRAME, Math.min(silent.length, last + 5) * FRAME);
}

// Shorten every pause longer than maxPause to maxPause, keeping half on each side and
// crossfading the cut so it cannot click.
function capPauses(samples) {
	const silent = silentFrames(samples);
	const keep = Math.round((maxPause * 100) / 2);
	const kept = [];
	let from = 0;
	for (let frame = 0; frame < silent.length; ) {
		if (!silent[frame]) {
			frame++;
			continue;
		}
		let end = frame;
		while (end < silent.length && silent[end]) end++;
		if (end - frame > keep * 2) {
			kept.push([from, (frame + keep) * FRAME]);
			from = (end - keep) * FRAME;
		}
		frame = end;
	}
	kept.push([from, samples.length]);
	const out = new Float32Array(kept.reduce((sum, [start, end]) => sum + end - start, 0));
	let position = 0;
	for (const [index, [start, end]] of kept.entries()) {
		const piece = samples.slice(start, end);
		if (index) for (let i = 0; i < FRAME && i < piece.length; i++) piece[i] *= i / FRAME;
		if (index < kept.length - 1) for (let i = 0; i < FRAME && i < piece.length; i++) piece[piece.length - 1 - i] *= i / FRAME;
		out.set(piece, position);
		position += piece.length;
	}
	return out;
}

// WSOLA: overlap-add 40 ms Hann windows, reading the input faster than writing the
// output, and nudging each read (within 10 ms) to where the waveform lines up with
// what was just written, so pitch stays put and the joins do not phase.
function stretch(input, factor) {
	const size = 960;
	const hop = size / 2;
	const tolerance = 240;
	const window = Float32Array.from({ length: size }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / size));
	const frames = Math.floor((input.length - size - tolerance) / (hop * factor));
	const output = new Float32Array(frames * hop + size);
	let previous = 0;
	for (let frame = 0; frame < frames; frame++) {
		let position = Math.round(frame * hop * factor);
		if (frame) {
			const natural = previous + hop;
			let best = -Infinity;
			const nominal = position;
			for (let shift = -tolerance; shift <= tolerance; shift += 2) {
				const candidate = nominal + shift;
				if (candidate < 0) continue;
				let dot = 0;
				let energy = 1e-9;
				for (let i = 0; i < hop; i += 2) {
					dot += input[candidate + i] * input[natural + i];
					energy += input[candidate + i] * input[candidate + i];
				}
				const score = dot / Math.sqrt(energy);
				if (score > best) {
					best = score;
					position = candidate;
				}
			}
		}
		for (let i = 0; i < size; i++) output[frame * hop + i] += input[position + i] * window[i];
		previous = position;
	}
	return output;
}

function fade(samples) {
	const length = Math.min(samples.length, Math.round(0.015 * SAMPLE_RATE));
	for (let i = 0; i < length; i++) {
		samples[i] *= i / length;
		samples[samples.length - 1 - i] *= i / length;
	}
	return samples;
}
