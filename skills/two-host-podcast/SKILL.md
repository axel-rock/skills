---
name: two-host-podcast
description: "Turn source material (articles, links, notes, research) into a short, fast two-host audio conversation (like NotebookLM Audio Overviews) and render it seamlessly with ElevenLabs Text to Dialogue."
disable-model-invocation: true
---

# Two-host podcast

Turn source material into a tight two-host conversation so a listener who read none of it knows what matters and what to do. Read `voice-ready-text` too: it governs every spoken line.

## Why it works

- **Whole-dialogue voice engine:** use ElevenLabs Text to Dialogue (`eleven_v3`), not separate single-voice clips stitched together.
- **Two writing passes in fresh contexts:** draft first, then run a separate producer critique and rewrite (ideally in a fresh subagent). The critique pass is where the script gets sharp.
- **Analysis, not summary:** explain what each source is for, what it means for the listener, and what to do. Call out hype and vendor spin.
- **Goal and spoken flow:** open with what changes the most. Every topic change is a handoff from the previous line. Never speak a title or segment name aloud.
- **Real friction:** one host knows the material, the other pushes back; they disagree genuinely at least twice.
- **Snappy, self-contained turns:** point first, short turns, zero bare fragments ("Noted.", "Was it?") that disappear by ear.

## 1. Brief

Write a short `brief.md`: who listens, what they already know, what they need (decisions, tests, links to read), two host names and roles, language, target length, and any must-have rule. Ask when unsure.

## 2. Material

Write `material.md` from sources actually read in full (never headlines or memory): URL, coverage (full, partial, headline only), key claim, publisher incentive, and why it matters to the listener.

## 3. Script

Run `references/script-prompt.md` with `{language}`, `{words}` (~170 words/minute; 3 minutes is ~500 words), `{host_a}`, and `{host_b}` over the brief and material. Save `plan.md` and `draft.md`.

## 4. Produce

Run `references/producer-prompt.md` in a fresh context over the brief, material, plan, draft, and `voice-ready-text`. Save `critique.md`, `script.json`, and readable `script.md`.

## 5. Check before paying

```bash
node scripts/check.mjs <episode-dir>
```

Catches spoken segment titles, turns too short to follow by ear, dashes, markdown or links, oversized segments (> 1,800 chars), and same-speaker boundaries. Fix the script, never weaken the check.

## 6. Render (spends credits: confirm first)

```bash
node scripts/render.mjs <episode-dir> HOST_A=<voice_id> HOST_B=<voice_id> --language=<code> --dry-run
ELEVENLABS_API_KEY=... node scripts/render.mjs <episode-dir> HOST_A=<voice_id> HOST_B=<voice_id> --language=<code>
```

Speaker names must match `script.json`. The dry run prints request chunks and max credit cost (real billing averages ~60% of max). The renderer hides seams between chunks, caps long silences, speeds audio up 10% without pitch shift (`--tempo=1` to disable), and outputs `episode.wav` (plus `episode.mp3` when `ffmpeg` is available). Re-rendering from saved `part-N.json` files is free. Technical rationale: `references/audio-seams.md`.

- Pick voices that match the language and delivery naturally. Library voices require a paid ElevenLabs API plan.
- Check remaining credits via `GET https://api.elevenlabs.io/v1/user/subscription`. Never print API keys.
- After rendering, transcribe the MP3 (Scribe or Whisper) to verify zero tags were read aloud and no sentence was dropped.

## 7. Hand over

Share the MP3, duration, credits used, and what to listen for (tags, seams, pace). Fold listener feedback back into the brief or prompts, not one-off patches.
