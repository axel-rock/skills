---
name: demo-repro
description: "Turn a messy screenshare (or code plus voice narration) into a clean, focused, animated product demo from real code, with safe placeholder data and voice-synced zooms."
disable-model-invocation: true
---

# Demo repro

Turn a cluttered live screen recording (with real customer names, `test 1 / test 2` sidebar clutter, and a tiny feature buried in the viewport) or a PR plus voiceover into a clean, focused animated product demo built from real code.

## Pick the lightest path

### Path 1: Code-to-motion UI spotlight (Remotion or isolated real component)

Best for one UI control, interaction, or before-and-after change (a model picker, an onboarding card, a triage state).

1. **Read the real component and styles** from the product repo so typography, tokens, spacing, and motion stay authentic. Never draw generic mockups.
2. **Strip everything that does not serve the point.** Keep only the minimal anchor context needed to orient the viewer.
3. **Swap in realistic placeholder data:** replace real customers and `test 1 / test ABC` noise with clean fictional labels (such as `Northwind`, `Q4 revenue review`, or `RFP review`), or hide the sidebar completely if it adds no clarity.
4. **Sync motion to narration** using word timestamps (ElevenLabs Scribe or Whisper):
   - Start wide for 1 to 2 seconds, then smoothly zoom and frame the hero control (`1.6x` to `2.5x`, eased `cubic-bezier`, 350 to 500 ms).
   - Land hover, click, and state transitions within 150 ms of the spoken cue.
   - Use soft dimming or blur outside the hero region rather than loud red boxes.
5. **Preserve the authentic look:** match the product's palette and fonts, avoid bouncy animations, and render crisp 1080p (`1920x1080`, `1080x1350`, or `1080x1920`) with a subtle cursor only when pointer movement explains the interaction.

### Path 2: Clean-stage Playwright replay (real running app)

Best for an end-to-end live workflow (uploading a file, running a job, showing real output).

1. **Use a dedicated non-admin demo workspace** seeded with clean fictional projects. Never record a production customer org or personal admin email.
2. **Automate with human pacing:** eased mouse paths, subtle click ripples, ~14 cps jittered typing, recorded at 1080p (`Xvfb` + `ffmpeg` CRF 14) while logging exact timestamps to `markers.json`.
3. **Compress waits in code:** run a single-pass `ffmpeg` piecewise `setpts` speed ramp using `markers.json`. Keep clicks real-time, squeeze long waits into 5 to 7 seconds with a small speed badge (`xN, M min S s`).
4. Delete throwaway demo runs after capture.

## Data curation sheet

Before rendering, write a short `curation.md` table next to the demo spec:

| Visible item | Action | Replacement | Why |
| --- | --- | --- | --- |
| Real customer name | replace | `Northwind` | Privacy and clarity |
| `test 1`, `test ABC` | remove or replace | `Q4 revenue review` | Cut dev clutter |
| Full app chrome (95% of frame) | zoom or crop | Hero control plus one anchor edge | Keep focus on the feature |

## Verification gate

Before handing off any video:

1. Generate a frame contact sheet (`ffmpeg -vf "fps=1,tile=6x4"`) and inspect every frame:
   - Zero real customer names, emails, API keys, or internal URLs.
   - Zero `test 1` or lorem ipsum clutter.
   - Hero control is readable on a phone screen without squinting.
   - Transitions land on the spoken cues.
2. Verify output encoding with `ffprobe`: H.264 `yuv420p`, AAC audio, `-14 LUFS`, `+faststart`. Never overwrite a previous render file.
