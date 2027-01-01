---
name: prove-before-handoff
description: "Verify deployed builds, live traces, full scope, and honest metrics before claiming work is ready, fixed, or done."
---

# Prove before handoff

Green local checks and passing CI prove compilation, not that the user's flow works. Prove the live outcome before handing back.

## 1. Verify the real deployed surface

- Test the actual preview, production URL, native build, or TestFlight group the user will open, using real user data rather than synthetic fixtures.
- Confirm deployment health directly (status code, live response, rendered view, audio playback, cross-device sync): a silent HTTP 400 or stale build can hide behind green CI.
- Read live session traces or server logs before judging a bug fixed or asking to merge. When preview traces are missing, restore observability before iterating blind.

## 2. Test beyond the reported symptom

- Exercise adjacent variations of the broken flow (unexpected inputs, mobile layout, reload, back navigation, multi-item lists), not only the single step the user just named.
- Benchmark the metric the user actually feels (end-of-message latency, concurrent load, real unit cost per item). State clearly what ran live versus what was simulated or fell back to heuristics.
- Check unit cost before scaling an eval, batch, or loop; avoid burning paid runs when a cheap local check or narrowed sample proves the fix.

## 3. Finish the whole ask

- Before replying, audit every requirement and open question in the thread: commit, push, mark the PR ready for review (never leave a PR in Draft and ask the user to click Ready), deliver every requested asset, and merge when explicitly authorized.
- Account for every item in the user's message so half-fixes and unanswered questions never force a follow-up.
- Bound external waits: if a reviewer, CI rerun, or remote command stalls, surface the blocker with a clear fallback or switch routes instead of idling silently for hours.
