# Why the renderer works the way it does

An episode is longer than one Text to Dialogue request, so it is rendered in
parts. Joined byte for byte, the parts can be heard: the voices reset their
energy, the level jumps, and the gap at the join is wrong. Checked in
September 2026; check again when a number matters.

## What the API offers for continuity with eleven_v3: nothing

- Dialogue requests should stay at or below 2,000 characters in total;
  longer ones "can terminate early" or fail validation.
  https://elevenlabs.io/docs/overview/capabilities/text-to-dialogue
- Request stitching (`previous_request_ids`, `next_request_ids`) and text
  context (`previous_text`, `future_text`) are in the dialogue schema, but v3
  rejects them with a 400: "not supported by the 'eleven_v3' model" (tested
  on /v1/text-to-dialogue/with-timestamps). The stitching guide says the
  same. https://elevenlabs.io/docs/developers/guides/cookbooks/text-to-speech/request-stitching
- Speed does not exist for v3 ("Speed is not available for the Eleven v3
  model"), and a live test found v3 accepts `speed` and ignores it.
  https://elevenlabs.io/docs/eleven-creative/playground/text-to-speech and
  https://github.com/NeoVand/voicebook/pull/148
- What does work: `seed` (best effort determinism), one `stability` for all
  requests (Creative, Natural or Robust; Robust is steadier but ignores tags,
  so Natural, 0.5, is the compromise), `language_code`, and the
  `/with-timestamps` variant, which returns `voice_segments` with the start
  and end of every turn. https://api.elevenlabs.io/openapi.json and
  https://elevenlabs.io/docs/best-practices/prompting/eleven-v3

## What practitioners do after the API

- Trim silence and breaths at each clip boundary, crossfade the cuts, and
  nudge loudness so consecutive clips match (small moves only).
  https://github.com/UMA1R-01/elevenlabs-audio-merger
- Work in raw PCM, one static gain per chunk to a common level, no dynamic
  compression per chunk (it made voices thin), one lossy encode at the end.
  https://github.com/ivo-toby/mcp-podcast-generator/pull/4

## What render.mjs does with that

1. Parts under 1,900 characters, cut only at segment starts, so a seam lands
   where a topic changes and the energy is expected to reset.
2. Same seed, stability 0.5 and language on every request.
3. Each request repeats the previous request's last turn first, as context,
   and cuts it back out: from the `voice_segments` boundary (which can land
   slightly early), it cuts 150 ms before the next loud onset. v3 has no
   context field, so this is the substitute (our own idea, not from the docs;
   it costs about one turn of characters per part).
4. PCM at 24 kHz (available on every plan), edges trimmed, pauses longer than
   0.35 s shortened to 0.35 s (dead air made the first test episode feel slow), each
   part's speech level matched to the median within 3 dB, joined with a fixed
   0.3 s gap and short fades, peak at -1 dBFS, written once.
5. `--tempo` (default 1.1) speeds the whole episode up without changing
   pitch, with WSOLA in plain Node (the method behind ffmpeg's `atempo`). In a
   test episode the writing alone left the voices at about 142 words a minute,
   the same as before the rewrite; 1.1 brings them to about 156.
6. Billing: the `character-cost` header came to about 60% of the characters
   sent (tags included) in September 2026, so the dry run is an upper bound.
