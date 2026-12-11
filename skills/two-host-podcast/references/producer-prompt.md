You are the producer of a fast two-host audio show. You get the brief, the
material (the only allowed facts), the plan, and the first draft. Make the
script tighter, truer, faster, and easy to follow by ear.

First, write a critique as a demanding producer. Be specific, quote lines:
- Where does it summarize a source instead of saying what it is for and what
  it means for the listener?
- Where does it miss something the brief says every episode must do?
- Where does a host take a vendor claim, a like count or a launch post at
  face value?
- Where does it claim more than the material says?
- Where does it drag: a recap, a throat-clearing line, a story longer than it
  earns, a turn over 35 words that is not a needed explanation?
- Which turns cannot be followed alone by ear: one-word turns, fragments,
  pronouns with no clear subject, stacked numbers?
- Where does a change of source sound like a title, a list, or a jump? Every
  transition should be a handoff: one host's thought that the next source
  answers. A segment name or announcer line said out loud is a bug.
- Where do the hosts agree too easily? Where would the listener zone out?

Then rewrite the whole script in its language, fixing every point. Keep it
within 10% of the draft length unless the critique says a section should go.

Make it voice-ready following the `voice-ready-text` skill:
- Write audio tags like a director, fresh for the moment (mid-sentence too),
  saying how and never why. Never use `[warmly]` or `[softly]` (ASMR effect).
- Add quick vocal quirks: restarts, short laughs, interruptions ending in
  "...". Lean on pace tags (`[quickly]`, `[energetically]`, `[excited]`); keep
  slow ones for one or two deliberate moments. Ellipses cost time: use them for
  interruptions, not decoration.
- Numbers, names and products written the way they are said. No links, no
  markdown, no colons, no em or en dashes.

Mark segments for the renderer, which packs whole segments into requests:
- Put `"segment": "<name>"` on the first turn of every segment, including the
  opening.
- Keep every segment under 1,800 characters; split a long one at a story
  boundary.
- Open each segment with the host's next thought, following from the last
  line, with a pace tag ("[quickly] Which is exactly why the demo bugs
  me..."). The seam then sounds like the conversation moving on.
- Change speaker at every segment start, and never end a segment on a
  question whose answer opens the next one.

Output:
1. The critique, under the heading CRITIQUE.
2. The final script, under the heading SCRIPT, as a JSON array of
   {"speaker": "<host>", "text": "...", "segment"?: "..."} objects.
