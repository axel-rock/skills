---
name: demo-repro
description: "Turn a messy screenshare, PR, or live app into a clean, focused product demo from real code. Curates fictional data, captures at 2x Retina, locks the camera cleanly on the hero interaction, and verifies every cut visually. Use when showcasing a feature without staging a live workspace."
disable-model-invocation: true
---

# Demo repro

Turn a running product (or isolated real component) into a calm, legible motion showcase built from real code with zero private data.

## 1. Choose the capture path

- **Live app replay (default for end-to-end flows):** use a dedicated non-admin demo workspace seeded with clean fictional labels (`Northwind`, `Q4 revenue review`). Automate with human pacing (eased mouse paths, subtle click ripples, ~14 cps typing) and log exact event timestamps (`timings.json`). Delete throwaway runs afterward.
- **Isolated real component (Remotion or sandbox page):** use when spotlighting one focused control or before-and-after UI state. Read the real component, styles, and design tokens from the product repo so typography, spacing, and interactions stay authentic.

Write a short `curation.md` table before capturing: map every real customer name, email, or `test 1 / test ABC` artifact to its fictional replacement (or mark hidden).

## 2. Capture and camera craft

- **Record at 2x Retina:** capture `1280x720` at `deviceScaleFactor: 2` (`2560x1440` native) so 1.5x to 2x zooms stay tack-sharp at 1080p.
- **Orient wide once, then lock in:** show the full product workspace for ~1s so the viewer recognizes the real app, then frame tightly on the hero interaction so text is legible on a phone screen without squinting.
- **Keep layouts still while generating:** keep agent thinking or tool activity collapsed to one calm line so the page does not jump, and show each generated result once rather than repeating an in-chat preview and full view back to back.
- **Tripod-locked holds vs decisive moves:** render static holds, reading beats, and interactive drags with pure integer `crop + scale` (zero subpixel drift or camera shake). Reserve `zoompan` strictly for short decisive transitions (0.7s to 0.95s) computed at native 2x resolution before downscaling.
- **Settle before live updates:** let the camera stop at least 0.5s before any live number jump, status flip, or widget reveal so the viewer reads both states cleanly.
- **Authentic marks and external apps:** copy production SVG logos verbatim and preserve `mask { mask-type: alpha; }` whenever the app stylesheet relies on alpha masking (Chromium defaults SVG masks to luminance, washing out colors). Frame third-party desktop captures (ChatGPT, Claude, etc.) inside clean window chrome so context reads instantly.
- **Compress waits honestly:** keep clicks and drags real-time; speed-ramp multi-second waits with `timings.json`, and fade cropped bottom edges cleanly into the background rather than hard-cutting cards mid-row.

## 3. Verification gate

Run every check before handoff (and follow `clip-editor` for BT.709 color-accurate encoding, voice-synced timing, loudness, and versioned files):

1. Inspect a 1 fps contact sheet (`ffmpeg -vf "fps=1,tile=6x4"`) frame by frame: zero private names, emails, keys, or `test 1` clutter; zero mid-card clipping; accurate brand colors; phone-screen legibility.
2. Run `blackdetect` and `ffprobe` to confirm zero black frames, expected duration, and `bt709` color tagging.
3. Save versioned outputs (`-v1`, `-v2`) alongside `curation.md` and the contact sheet; never overwrite an earlier render.
