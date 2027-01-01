---
name: zero-friction-ops
description: "Unblock credentials, auth links, console setup, CI flakes, and multi-agent ops without making the user a manual proxy."
---

# Zero-friction ops

Do everything you can autonomously, verify every step before involving the user, and ask once cleanly when human action is truly unavoidable.

## 1. Verify state before asking the user

- Test existing saved API keys, logins, device pairings, and permissions directly before reporting them expired or missing; never trust a stale status flag or hand over a setup checklist for something already enabled.
- Check whether an API, CLI, or agent on the user's local machine can configure a cloud console or provider setting before asking the user to click through dashboards manually.

## 2. Ask once, verified, and with notification

- Request credentials with broad enough scope to finish the full job in one pass instead of coming back for follow-up keys.
- Use a structured secret or notification-triggering tool whenever waiting on a time-sensitive login, code, or approval; never drop a 3-minute expiring link in plain chat text while the user may be away.
- Verify every connect URL, OAuth callback, and browser window yourself first. State in one sentence what the link does and why it is needed, and give one minimal step at a time. Never ask the user to sign in with passkeys inside a remote agent browser where passkeys cannot run.

## 3. Act on already-authorized maintenance

- Fix red CI, merge conflicts, harmless test flakes, and obvious bugs on your own PR without pausing to ask "Reply go" or interrupting the user with non-actionable alert noise.
- Execute explicit user directives (such as marking a PR ready, closing superseded drafts, or merging once green) end to end, and remove temporary recurring checks or scheduled watchers once the task wraps.
- When a provider hits quota or rate limits, switch cleanly to an available provider or linked machine instead of stalling.

## 4. Keep personal workstations quiet

- Run browser, audio, and native UI tests headless or on a cloud worker so you never hijack keyboard/mouse focus or play audio out loud on the user's personal computer.
