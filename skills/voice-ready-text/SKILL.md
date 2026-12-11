---
name: voice-ready-text
description: "Prepare text for ElevenLabs v3 and v4 speech (pacing, director-style audio tags, spoken numbers, single-voice and two-host dialogue)."
---

# Voice-ready text

Write text that will be heard, not read. Hold that rule on every sentence. Use this skill for briefings, narrated articles, voice notes, podcast scripts, and anything sent to ElevenLabs v3 or v4.

## Models and limits

- **Single voice:** Eleven v4 (`eleven_v4`) for narration (`eleven_v4_turbo` for live replies). Set `stability` to Natural (`0.5`) and reuse one `seed` across parts. Robust steadies the voice but ignores tags.
- **Two speakers (Text to Dialogue):** Eleven v3 (`eleven_v3`). Keep each request under 1,900 characters so the model never stops early.
- **Voice choice matters most:** audio tags cannot rescue a flat or mismatched voice. If a line falls flat, try another voice before piling on tags.

## Pick the delivery mode

Match the cadence to the format instead of forcing one style everywhere:

- **Calm narrative or briefing (default for one voice):** direct, steady, no hype. Two or three audio tags per paragraph where the tone turns, none where it stays level. Skip filler words.
- **Expressive read (only when asked):** frequent audible turns that follow every shift in attitude, coloring the exact word or phrase that carries the point.
- **Lively two-host dialogue:** fast by default, short turns, pushback, and natural spoken quirks (quick restarts, reactions, interruptions).

## Audio tags

Direct the voice in square brackets like a film director, fresh for the exact moment instead of picking from a stock menu. Put tags mid-sentence as well as at the start.

- **Range of directions:** feelings (`[quietly proud]`, `[skeptical]`, `[amused]`), sounds (`[chuckles]`, `[sighs]`, `[exhales]`, `[whispers]`), pace (`[quickly]`, `[slowly]`, `[building up]`), or small scenes (`[fond little eye roll]`, `[leaning in, a little conspiratorial]`, `[deadpan]`).
- **Say how, never why.** Write the delivery, not the reason behind it. A reason inside brackets (like `[almost a whisper, because it is huge]`) can get read aloud.
- **Never use `[warmly]` or `[softly]`.** They tend to sound like ASMR.
- **Swap bad tags, do not strip them all.** If a voice ignores a tag, reads it aloud, or makes a stray noise, replace that single tag.

## Write for the ear

- **Point first, one idea per sentence.** Follow a long sentence with a short one.
- **Spoken grammar and contractions:** "you're", "here's the catch", "so basically". Match the caller's register without sounding like a textbook.
- **No colons, no em or en dashes, no lone-word sentences** ("Orange."). Use periods, commas, or an ellipsis (`...`) for a real pause or interruption.
- **Rare emphasis:** ALL CAPS on one word at a time, sparingly.
- **No markdown, lists, tables, headings, or emojis.** Turn lists into speech: "Three things. First... Second... Last..."
- **Spoken transitions, never titles.** Use "which brings us to" or "okay, second thing". A heading or segment name read aloud sounds robotic.

## Say it the way a person reads it

- **Numbers and money:** "about two point four million euros", not `€2.4M`. Round when exact digits add no value.
- **Dates and times:** "Tuesday the fourteenth", "half past three".
- **Acronyms:** spell out on first use, or space/dot letter-by-letter ones ("A P I", "S.Q.L.").
- **Links, emails, paths, and code:** never read them out. Describe them ("the link is in the notes").
- **Symbols:** write "and", "percent", "versus", "about", not `&`, `%`, `vs.`, `~`.

## Two speakers

For the Text to Dialogue API, send one object per turn with its own speaker voice. When a single text is needed, prefix each turn with the speaker's name.

- **Clear roles:** one host knows the material; the other asks what the listener would ask and pushes back.
- **Short turns, full thoughts.** Long monologues kill the conversation. Never write bare fragments ("Noted.", "Both.", "Was it?"): a listener cannot see what they point to. Carry the point in the reaction: `[laughs] Okay, fair, the price is the catch.`
- **Vocal quirks (dialogue only):** occasional restarts ("it's, it's basically"), quick hedges ("I mean", "you know"), and interruptions ending in `...` that the other speaker picks up.
- **Tag every turn separately.** A tag never carries across speakers.

## Other languages

Write the spoken language, not the written one (for casual French: `"t'as vu ?"`, `"j'sais pas"`, `"y'a"`, drop `"ne"` in negations).

- Keep audio tags in English (`[laughs]`, `[quickly]`) regardless of language.
- Write numbers as spoken in that language (`"quarante pour cent"`, `"douze euros cinquante"`).
- Keep tech terms in English when native speakers actually say them that way.

## Check before and after rendering

- **Before paying:** check for dashes, colons, markdown, links, spoken segment titles, and tags that explain "why".
- **After rendering:** transcribe with Scribe or Whisper and diff against the script to catch read-aloud tags, dropped lines, or mangled names.
