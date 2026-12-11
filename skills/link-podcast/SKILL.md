---
name: link-podcast
description: "Turn shared team links (for example from Slack) into a fast two-host audio episode that checks each link against what the team does today, how to measure it, and how to test it this week."
disable-model-invocation: true
---

# Link podcast

Turn links a team shared into a short, fast two-host show. Not a summary of chat: an analysis of what each link proposes against what the company does today. For every link worth time, the listener hears the takeaway, how it could help product or growth, how to measure it, and the fastest test. Plenty of shared posts are engagement farming; the show says so.

This skill collects and analyzes the links. Script writing and audio rendering follow `two-host-podcast` and `voice-ready-text`.

## 1. Collect links

Default window: the last 48 hours, read-only from the team's chat tool (such as Slack).

- Search messages containing links in the window.
- Public channels only. Skip DMs and group DMs, even when readable.
- Drop internal links (PRs, previews, trackers, alerts, internal docs, CRM), requests to boost the team's own posts, and prospect websites. Keep external links someone found worth sharing.
- Fetch every thread in full. Resolve user IDs to first names. Threads are context, not the subject.

## 2. Capture where the company stands

Write `context.md` (refresh if older than a week):

- **Product:** read repository agent instructions, skim recent feature folders and `git log`.
- **Measurement (read-only):** check analytics events, dashboards, feature flags, evals, error tracking, CRM, or SEO tools available in the environment. Never create, send, or modify anything.
- **Gaps and levers:** list what is unmeasured ("no A/B tests", "meetings are not tracked") and which fast test levers already exist.

## 3. Read and analyze each link

Read the real content, not the headline: fetch the page directly, use `https://api.fxtwitter.com/<user>/status/<id>` for X posts and articles, or a web reader/transcript tool when a site blocks fetches. Record each link in `material.md`:

- **Source and coverage:** full, partial, or headline only. Never fill missing text from memory.
- **Core claim:** the one point or number that matters.
- **Incentive check:** who is behind it and what they sell. Flag engagement farming ("DM me", course or agency funnel, big numbers with no baseline, launch post dressed as news).
- **Against today:** what the team already does, from `context.md` and the codebase.
- **Action:** what it would change, the exact metric or measurement gap, the fastest test (one week or less, with an owner), and the pass bar.
- **Team comment:** at most one line, only if it adds context.

## 4. Script, check, render

Follow `two-host-podcast` from step 3 using `references/brief.md`, passing `context.md` to every pass, hosts MAYA and FELIX, and the requested language (English by default). Render audio only when asked, and confirm credit cost first.

## Output layout

```text
<date>/
  context.md      what the company does, measures, and lacks
  material.md     every link read and analyzed, with sources
  plan.md         verdicts, segments, order
  draft.md        pass one script
  critique.md     producer notes
  script.json     final turns: [{"speaker": "MAYA", "text": "...", "segment": "..."}]
  script.md       readable version of the script
  part-N.json     saved API requests (audio and timestamps)
  episode.wav     rendered audio (plus episode.mp3 when ffmpeg is installed)
```
