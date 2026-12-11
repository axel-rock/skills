---
name: benchmarks
description: "Create or run Git benchmark suites and capability scorecards (YAML + JSONL)."
---

# Benchmarks

Keep capability scorecards, product goals, and vendor comparisons fast to run, honest, versioned in Git, and safe to share.

Use this for structured pass/fail or graded scorecards. Keep high-volume stochastic LLM trace evals and human annotation queues in a dedicated eval platform (such as Langfuse or Braintrust).

## File layout

One folder per suite under `suites/<slug>/` with two files:

- `suite.yaml`: metadata, visibility, default comparison targets, and cases.
- `runs.jsonl`: append-only run snapshots, one compact JSON object per line.

### `suite.yaml` contract

```yaml
suite: short-lowercase-slug
title: Human-readable title
summary: One plain sentence saying what this suite measures.
visibility: private # mandatory: "private" or "public" (never omit)
mode: progression # "progression" (versions over time) or "comparison" (vendors/models side by side)
owner: team-name
featured:
  - latest:baseline-target
  - latest:current-target
# Optional for 0-to-N graded suites:
# score_scale: 5
# holds_at: 4

cases:
  - id: short-case-slug
    title: Clear check sentence in plain words
    group: Optional section heading # keeps large suites scannable
    weight: blocker # blocker | important | nice
    source: "Where this requirement came from (PR, issue, doc, or date)"
    grader:
      type: command # command | metric | query | agent-judge | human
      run: "pnpm test path/to/check.test.ts"
      # Optional depending on grader type:
      # threshold: "< 25 ms"
      # query: "SELECT ..."
      # rubric: "Binary pass rule for an independent agent audit."
      # signoff: "owner-name"
      # valid_for_days: 30
```

### Grader hierarchy

Pick the cheapest, most deterministic grader that proves the claim:

1. `command`: unit, integration, e2e, or CLI test. Exit 0 passes.
2. `metric`: measured value against an explicit `threshold` (latency ms, cost/day, score >= N).
3. `query`: SQL or API check against real or staging data.
4. `agent-judge`: independent code or artifact audit against a strict binary `rubric`, citing exact evidence.
5. `human`: manual sign-off or blind review. Always set `valid_for_days` so old approvals flip to `stale` instead of silently rotting.

### `runs.jsonl` contract (append-only)

```json
{"run_id":"v2.0-rc1","target":"app-v2","label":"App v2 (PR #412)","version":"v2.0-rc1","commit":"abc1234","at":"2026-06-10T10:00:00Z","note":"One sentence on what changed.","results":{"short-case-slug":{"status":"pass","score":4,"value":"18/18 tests","evidence":"PR #412 (sso.test.ts)"}}}
```

Valid `status` values: `pass`, `partial`, `fail`, `untested`. Include integer `score` (`0..score_scale`) when `score_scale` is defined.

## Workflows

### Create a suite

1. Set `visibility` first. Default to `private` if the suite touches customers, teammates, internal metrics, or internal URLs. Use `public` only for clean shareable benchmarks.
2. Choose `mode`: `progression` for version hill-climbing; `comparison` for side-by-side vendors or models.
3. Write concrete, checkable cases with real `source` provenance. Group with `group:` above 10 cases.
4. Record at least a baseline run in `runs.jsonl` and set `featured:`.
5. Run the repo's validation and summary checks.

### Add a run

1. Read `suites/<slug>/suite.yaml` first so every case ID and grader matches.
2. Gather real proof: run `command` and `metric` checks, inspect real outputs for `agent-judge`, and mark unverified cases honestly as `untested` or `partial`.
3. Append one new line to `suites/<slug>/runs.jsonl`. Never rewrite or delete past runs.
4. Update `featured:` only when the default comparison pair changes.
5. Re-run validation and report the headline score delta (`baseline -> current`).

## Guardrails

- **Privacy boundary:** automated checks must reject customer names, teammate names, or internal URLs in any `public` suite.
- **Evidence required:** every `pass` or high score cites executed proof (command output, measured number, PR, or code). Never grade from unexecuted code.
- **Append-only history:** fix mistakes with a new run line, not by rewriting history.
