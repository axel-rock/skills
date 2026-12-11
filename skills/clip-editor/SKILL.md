---
name: clip-editor
description: "Cut, pace, and edit video in code using ffmpeg, Remotion, and word-level transcripts (ElevenLabs Scribe or Whisper) to turn interviews or screen recordings into sharp clips."
disable-model-invocation: true
---

# Clip editor

Edit video reproducibly in code (`ffmpeg`, Remotion, and word-timestamped transcripts) instead of scrubbing a timeline by hand.

## First call: raw trim or produced cut?

Do not over-edit when raw wins:

- **Quick software teases:** a clean raw H.264/AAC trim (original aspect ratio, `<= 1920x1200`, dead start/end and glitches cut, no captions or crop) often feels more authentic than a heavily produced social edit.
- **Interviews, explainers, multi-clip cuts, or noisy captures:** use the code pipelines below. If the screen itself is cluttered or shows private data, switch to `demo-repro`.

## Pipeline A: Cut clips from an interview or long recording

1. **Transcribe with word timestamps** (ElevenLabs Scribe or local Whisper) and save `transcript-words.json` next to the source video.
2. **Build `cut-list.json`:**
   - One point per clip (15 to 60 seconds for short clips; 2 to 4 minutes only if the story needs the full arc).
   - **Hook in the first 2 seconds:** cut throat-clearing, setup, and filler intros.
   - **Tighten pacing:** trim pauses longer than 450 ms down to ~180 ms and cut verbal stumbles cleanly at word boundaries.
   - **Reframe by platform:** native 16:9 for web/YouTube/X demos; 4:5 (`1080x1350`) or 9:16 (`1080x1920`) for mobile feeds, keeping the speaker's eyes in the upper third and UI text readable on a phone.
3. **Render with `ffmpeg`** (`-c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart`, audio normalized to `-14 LUFS`, 48 kHz AAC).
4. **Captions (only when helpful):** crisp sans-serif, high contrast, at most 3 to 5 words per phrase synced to word timestamps, never covering the UI.

## Pipeline B: Voice-driven Remotion composition

Use when combining narration (real recorded voice or TTS prepared with `voice-ready-text`), screen clips, code diffs, and animated callouts:

1. **Audio first:** transcribe the narration to word timestamps before writing a single frame of animation. A real human voice beats TTS for trust whenever available.
2. **Restrained visual style:** clean typography, generous whitespace, calm color palette, subtle motion, zero cartoon stickers or rapid meme cuts.
3. **Sync transitions to exact cue words** (within ~150 ms) using the word timestamps.

## Verification gate

Before handing off any rendered clip:

1. Generate a 1 fps contact sheet (`ffmpeg -vf "fps=1,tile=5x4"`) and inspect every frame for clipped text, awkward jump cuts, dead frames, or private data left on screen.
2. Check duration, codec, and loudness with `ffprobe` (`yuv420p`, `+faststart`, `-14 LUFS`, audio and video streams matching).
3. Save outputs as versioned files (`clip-v1.mp4`, `clip-v2.mp4`) and never overwrite an approved cut.
