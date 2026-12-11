---
name: clip-editor
description: "Cut, pace, composite, and encode video in code with ffmpeg, Remotion, and word-level transcripts (ElevenLabs Scribe or Whisper). Covers raw trims vs produced cuts, voice-synced timing, BT.709 color-accurate encoding, and visual QA."
disable-model-invocation: true
---

# Clip editor

Edit and encode video reproducibly in code (`ffmpeg`, Remotion, and word-timestamped transcripts) instead of scrubbing a timeline by hand.

## 1. Raw trim vs produced cut

Do not over-edit when raw wins:

- **Quick software teases:** a clean raw trim (original aspect ratio, `<= 1920x1200`, dead start/end and glitches cut, no captions or heavy crop) often feels more authentic than a heavily produced social edit.
- **Interviews, explainers, multi-clip reels, or cluttered screenshares:** use the pipelines below. If the screen needs fictional data curation or fresh UI capture, switch to `demo-repro`.

## 2. Pipeline A: Transcript-driven clips

1. **Transcribe with word timestamps** (ElevenLabs Scribe or local Whisper) and save `transcript-words.json` next to the source video.
2. **Build `cut-list.json`:**
   - One clear point per clip (15 to 60s short-form; 2 to 4 min only if the arc earns it).
   - Hook in the first 2 seconds: cut throat-clearing, setup, and filler intros.
   - Tighten pacing: trim pauses longer than 450 ms down to ~180 ms while cutting cleanly at word boundaries.
   - Reframe by platform: native 16:9 for web/YouTube/X demos; 4:5 (`1080x1350`) or 9:16 (`1080x1920`) for mobile feeds, keeping the speaker's eyes in the upper third and UI text legible on a phone.
3. **Captions (only when helpful):** crisp sans-serif, high contrast, at most 3 to 5 words per phrase synced to word timestamps, never covering the UI.

## 3. Pipeline B: Voice-driven Remotion and compositing

Use when combining narration (real recorded voice or TTS prepared with `voice-ready-text`), screen clips, cursor tracks (`display.mp4` + `cursor.json`), or animated callouts:

- **Audio drives timing:** transcribe narration to word timestamps (`timing.json`) before writing animation frames. Real human voice beats TTS for trust whenever available; land transitions within ~150 ms of cue words.
- **Restrained visual style:** frame 0 must already be drawn and readable (no blank fade-in); highlight at most one key phrase per beat; keep real UI, code, or numbers as the hero.

## 4. Encoding and QA gate (single source of truth)

- **Preserve exact sRGB and brand colors (BT.709):** ffmpeg defaults RGB-to-YUV conversion of PNGs and graphics to untagged BT.601, which visibly washes out brand logos and shifts pure white. On both segment encodes and concat muxes, set:
  - filter: `scale=out_color_matrix=bt709:out_range=tv`
  - codec: H.264 High `yuv420p`, `-x264-params colorprim=bt709:transfer=bt709:colormatrix=bt709:fullrange=off`, plus `-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv`, `-movflags +faststart`.
- **Audio (when present):** 48 kHz AAC normalized via two-pass `loudnorm` to `-14 LUFS` without re-encoding video on remux. Place output flags before the output path.
- **Verify every render before handoff:**
  1. `ffprobe`: confirm resolution, fps, duration, `yuv420p`, `color_space=bt709`, `color_primaries=bt709`, `color_transfer=bt709`, `color_range=tv`, and `-14 LUFS` when audio is present.
  2. `blackdetect`: confirm zero unintended black frames.
  3. Contact sheet (`ffmpeg -vf "fps=1,tile=5x4"`): inspect visually for clipped text, jump cuts, color accuracy, safe-area violations, and private data.
  4. Scribe round-trip check on any synthesized voiceover to catch clipped or mispronounced words.

## 5. File hygiene

- Save versioned outputs (`clip-v1.mp4`, `clip-v2.mp4`, `-raw-trim`); never overwrite an earlier render.
- Keep heavy `node_modules` and Remotion caches out of git (install in `/tmp` or a gitignored directory).
