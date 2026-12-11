---
name: adversarial-review
description: "Read-only adversarial review of risky changes (auth, billing, data, recovery, tests)."
---

# Adversarial review

Find the failure that an ordinary review would miss. Return findings, not
patches.

## Set the review boundary

1. Fix the review base. Use the named PR or diff. If none is named, state the
   merge base or files you will inspect.
2. Read the project instructions, source requirement, and changed tests.
3. Use a fresh reviewer that did not implement the change when practical.
4. Keep the pass read-only. Do not edit code, rewrite tests, or expand the
   requested scope.

## Attack the change

Derive the relevant invariants from the project and the diff. Do not assume
that every category applies. Typical risk surfaces include:

- Authentication and tenancy: no session, wrong tenant, revoked membership,
  stale credentials, confused owner and subject.
- Persistent data: partial writes, stale reads, deletion, migration, replay,
  backup, restore, and recovery after interruption.
- Side effects: retries, duplicate delivery, idempotency, ordering, timeouts,
  and a crash between state change and acknowledgement.
- Runtime bounds: self-triggering loops or mismatched schedule/prune predicates,
  silently swallowed promises, ack-before-durability paths, uninstrumented raw
  I/O, memory cliffs on large payloads, and fan-out without per-recipient isolation.
- Money and external systems: fail-open behavior, unavailable providers,
  duplicate charges, webhook replay, and hidden authority expansion.
- AI and tools: untrusted context, tool permission drift, compaction, prompt
  injection, cross-user context, and claims not backed by tool evidence.
- Public sharing: unpublished or revoked content, cache leaks, origin power,
  and access that outlives its grant.

For each relevant surface, ask who can cause the action, whose data or money it
affects, what proves success, what happens halfway through, and how a person can
recover.

## Attack the tests

For every changed test, ask whether it can fail for the bug it claims to catch.
Look for:

- The system under test is mocked or reimplemented in the fixture.
- The assertion only repeats fixture data or current implementation details.
- A missing negative case hides an authorization or boundary failure.
- A permission matrix or snapshot changed to bless the new behavior without a
  separate requirement.
- Sleeps replace a state or event assertion.
- Errors are swallowed, retries are not observed, or cleanup never runs.
- A historical regression fixture was deleted, narrowed, or weakened.

Prefer a small reproduction, existing adversarial suite, or concrete reasoning
chain over a speculative warning.

## Report only actionable findings

Return a numbered list ordered by severity. Each finding contains:

- `severity`: high, medium, or low
- `evidence`: exact file and line, command output, or reasoning chain
- `failure`: the user-visible or system consequence
- `demanded fix`: one sentence that states the required outcome, not a patch

Do not add praise padding or restate the change description. Do not report an
unrelated pre-existing issue unless it blocks safe use of the change. If there
are no actionable findings, say so and name any material residual risk or
untested boundary.

One pass is enough unless substantial new code changes the attacked boundary.
