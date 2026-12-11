#!/usr/bin/env node
// Check a script.json before paying for audio. Exits 1 on a problem.
//
//   node check.mjs <episode-dir>
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_SEGMENT_CHARACTERS = 1800;
const turns = JSON.parse(readFileSync(join(process.argv[2], 'script.json'), 'utf8'));
const segmentNames = turns.map((turn) => turn.segment?.toLowerCase()).filter(Boolean);
const problems = [];

let segmentSize = 0;
let segmentReported = false;
for (const [index, turn] of turns.entries()) {
	const where = `turn ${index + 1} (${turn.speaker})`;
	const spoken = turn.text.replace(/\[[^\]]*\]/g, '').trim();
	if (!turn.speaker || !turn.text) problems.push(`${where}: needs speaker and text`);
	if (/[—–]/.test(turn.text)) problems.push(`${where}: em or en dash`);
	if (/#|\*\*|https?:\/\//.test(turn.text)) problems.push(`${where}: markdown or a link`);
	if (spoken.split(/\s+/).length < 3) problems.push(`${where}: too short to follow by ear: "${spoken}"`);
	// An announcer line reads a segment name as a title: "Cost corner!", "Okay, the lead hunt!".
	const opening = spoken.toLowerCase().split(/\s+/).slice(0, 8).join(' ');
	if (segmentNames.some((name) => new RegExp(`${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*[!,:]`).test(opening))) {
		problems.push(`${where}: says a segment name out loud`);
	}
	if (turn.segment) {
		if (index && turns[index - 1].speaker === turn.speaker) problems.push(`${where}: same speaker across a segment start`);
		segmentSize = 0;
		segmentReported = false;
	}
	segmentSize += turn.text.length;
	if (segmentSize > MAX_SEGMENT_CHARACTERS && !segmentReported) {
		problems.push(`${where}: segment over ${MAX_SEGMENT_CHARACTERS} characters`);
		segmentReported = true;
	}
}

const words = turns.reduce((sum, turn) => sum + turn.text.replace(/\[[^\]]*\]/g, '').split(/\s+/).filter(Boolean).length, 0);
console.log(`${turns.length} turns, ${words} spoken words, about ${(words / 170).toFixed(1)} minutes`);
for (const problem of problems) console.log(`  ${problem}`);
process.exit(problems.length ? 1 : 0);
