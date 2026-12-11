# Operating contract

Use this reference to turn a broad growth goal into a bounded operating loop.

## One outcome at a time

Translate the request into one outcome that is close to product value:

- acquisition: a qualified person reaches the product;
- activation: the person receives the first useful result;
- revenue: the business receives net contribution, not only gross sales;
- retention: the person returns and receives value again;
- referral: an existing user creates a qualified new user.

Name one primary metric and a small set of guardrails. Traffic, impressions,
followers, clicks, and generated assets are inputs unless the product goal is
explicitly one of those things.

Do not combine incompatible goals into one score. If the owner wants both
growth and learning, state which one wins when they conflict.

## Establish the product context

Record only supported facts:

1. Product and category.
2. Target person and anti-persona.
3. Useful result and time to value.
4. Current alternative and switching friction.
5. Offer, price, and business model.
6. Proof, allowed claims, and known objections.
7. Brand voice and prohibited wording.
8. Current channels and funnel.
9. Baseline metrics and data quality.
10. Team, budget, tools, and action authority.

Prefer exact customer language from consented research, support, sales, reviews,
or public sources. Keep the source and date. Do not polish raw evidence into a
claim before the owner accepts the interpretation.

## Find the bottleneck

Inspect the funnel in order:

```text
reach -> qualified visit -> start -> first value -> return -> pay -> refer
```

The next experiment should address the largest supported constraint. Examples:

- No reliable events: measurement is the bottleneck.
- Visitors cannot complete the main action: the product path is the bottleneck.
- Qualified people do not understand the offer: message or proof is the
  bottleneck.
- Activated users do not return: retention is the bottleneck.
- The funnel converts and capacity exists: acquisition can be the bottleneck.

Do not add traffic to compensate for a broken activation, checkout, or
retention path.

## Choose one useful experiment

An experiment needs:

- observation and source evidence;
- hypothesis and causal mechanism;
- target segment;
- one primary metric and guardrail metrics;
- current baseline;
- smallest intervention that can test the hypothesis;
- sample or time window;
- success, failure, and stop criteria;
- expected cost and downside;
- action owner and approval needs.

Change one major variable when practical. If several changes must ship together,
call it a package test and do not claim which part caused the result.

Prefer tests that are cheap, reversible, quick to learn from, and close to the
current bottleneck. Do not use a scoring formula to hide weak evidence.

## Persistent state

Follow the project's storage convention. If none exists, use:

```text
.agents/growth/
  context.md
  scoreboard.md
  experiments/
  loops/
    <loop-name>.json
    <loop-name>.log
  runs/
```

Loop state can include:

```json
{
  "loop": "weekly-growth-review",
  "lastRun": "2026-08-30T09:00:00Z",
  "cursor": "source-specific-watermark",
  "handled": ["stable-dedupe-key"],
  "cooldowns": {"entity-id": "2026-09-06T09:00:00Z"},
  "inFlight": ["experiment-id"],
  "counters": {"entity-id:attempts": 1},
  "isEnabled": true
}
```

Use stable opaque identifiers instead of personal data. Prune expired state.
Advance a cursor only after a successful read and durable record. On the first
run, default the cursor to now. Backfill only after a dry run.

Every run logs the time, source cursor, items checked, items qualified, actions
staged, actions executed, authority reference, and final status. An uncertain
external result remains uncertain until provider readback resolves it.

## Portfolio allocation

Keep separate context, state, credentials, audiences, and evidence for every
product. Create a portfolio view from aggregate metrics only.

For each candidate next action, estimate:

- expected product outcome;
- evidence confidence;
- effort and cash cost;
- time to learn;
- reversibility;
- operational and brand downside;
- whether the team can use the result.

Allocate one reviewable unit at a time. Do not silently move money or data
between products. Do not starve a small product because another product has
larger raw traffic. Normalize against its own baseline and strategic goal.

## Learning record

Close each experiment with one of:

- supported: the result cleared the declared decision rule;
- rejected: it moved against the hypothesis or caused a guardrail failure;
- inconclusive: the data could not distinguish a useful effect;
- invalid: tracking, implementation, contamination, or execution broke the test.

Record what should change in product context, channel rules, claims, future
experiments, or stop conditions. Do not rewrite an invalid test as a loss or a
small correlation as a causal win.
