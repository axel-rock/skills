---
name: rd-note
description: "Capture a technical R&D investigation while its evidence, chronology, measurements, failed approaches, and decisions are still recoverable. Use when significant research wraps or needs to support a technical post or R&D dossier."
disable-model-invocation: true
---

# R&D note

Capture the investigation while context is still fresh. This note is an internal evidence record, not marketing copy.

## Location

Follow the repository's existing convention. Otherwise use:

```text
docs/research/<yyyy-mm>-<slug>.rnd.md
```

Keep public articles separate so internal evidence can stay private.

## Frontmatter

Use only fields the project supports:

```yaml
---
title: Short factual title
date: 2026-08-30
status: capturing # capturing | complete
authors: [author-handle]
prs: []
issues: []
branches: []
tags: []
---
```

Use the date the work actually happened.

## Sections

1. **The difficulty:** state the exact technical problem as a question.
2. **State of the art and its limits:** what existed, what was tried, and where it broke down. Link primary sources with dates.
3. **Hypotheses:** number the beliefs held before starting, including the ones that failed.
4. **What we did:** real chronology linking commits, PRs, issues, experiments, and reviews.
5. **Measurements:** raw numbers and their exact source. Separate fresh measurements from recalled or estimated values.
6. **Knowledge acquired:** what is now known, including refuted hypotheses and abandoned paths. Turn each finding into a rule when possible.
7. **Open questions:** what remains unproven and the safest next test.

## Rules

- Preserve rejected alternatives and the exact evidence that killed them.
- Record dates, commands, and artifact paths that prove when work appeared.
- Never copy secrets, credentials, or private customer data into the note; point to a protected location instead.
- Never rewrite a failure as a success. Label missing evidence as unverified.
