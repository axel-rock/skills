---
name: runtime-guardrails
description: "Build mechanical reliability guardrails (bounded loops, durable acks, budgeted I/O, deploy probes) into backend systems."
---

# Runtime guardrails

Prevent runaway loops, silent data loss, blind I/O, memory cliffs, and false-green deploys across any backend. Prefer architecture, types, lint rules, and invariant tests over prose reminders.

Apply these five laws whenever you design, change, or review schedulers, background jobs, webhooks, queues, storage adapters, or deploy pipelines.

## 1. Bound every self-triggering loop

- Use one shared predicate for both "is work due?" and "what clears the work?" Never let scheduling and pruning disagree on what counts as actionable.
- Enforce a minimum re-arm gap, exponential backoff on rapid re-arms or failures, and a circuit breaker that pauses and alerts after repeated failures instead of spinning forever.
- Bound every background wake by both item count and wall-clock time.
- Add an invariant test proving that an un-clearable item cannot cause a tight re-arm loop.

## 2. Persist before acknowledging

- Never return a success status (200, 202, 204) for telemetry, webhooks, or queued events until the data is durably stored.
- Never silently swallow errors with empty catch blocks or unawaited fire-and-forget calls. Route background work through one supervised helper that logs and signals failures, and enforce the ban in the repo linter.
- Re-arm stranded pending work on boot so crashes between save and schedule self-heal.

## 3. Enforce telemetry and budgets at the port

- Put every database, outbound network, file storage, queue, and scheduler call behind one typed port.
- Emit redacted signals and enforce versioned code budgets (call counts, latencies, wake rates) inside the port wrapper, not in scattered call sites or manual third-party dashboards.
- Keep high-volume success counters aggregated or in memory so telemetry itself never trips platform write limits; always emit errors and breaches.
- Raise a native user-facing alert (with cooldown, suppressed on previews/sandboxes) whenever a budget breaches or a circuit breaker opens.

## 4. Respect platform memory and fan-out cliffs

- Stream large payloads instead of buffering whole bodies in worker memory, and enforce explicit size caps safely below the runtime memory limit.
- Never fan out to many recipients in a single fail-fast loop. Use a queue with per-recipient retries and a dead-letter consumer, or bounded-concurrency fan-out that respects batch size and byte limits.

## 5. Gate every deploy with a synthetic probe

- Health endpoints only prove a process started. Pair deploys with an authenticated synthetic probe against an isolated account that verifies real storage read/write, background execution, key public endpoints, and zero budget breaches.
- Wire deploy failure to automatic rollback to the last healthy version, and keep one quiet out-of-band alert outside the app itself.
