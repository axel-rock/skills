# Output templates

Follow the project's existing format first. Use these compact forms only when
the project has no equivalent.

## Product context

```markdown
# Growth context: <product>

Updated: <date>
Owner: <person or role>

## Product truth
- Useful result:
- Target person:
- Anti-persona:
- Current alternative:
- Offer and price:
- Proof and source:
- Allowed claims:
- Prohibited claims or audiences:

## Funnel
<source -> qualified visit -> start -> first value -> return -> pay -> refer>

## Current objective
- Outcome:
- Primary metric:
- Guardrails:
- Baseline and window:
- Data quality:
- Constraint:

## Operating limits
- Tools and accounts:
- Budget:
- Existing runtime grants:
- Required approvals:
```

## Portfolio scorecard

```markdown
| Product | Outcome | Baseline | Bottleneck | Evidence confidence | In-flight test | Next decision date | Risk |
| --- | --- | ---: | --- | --- | --- | --- | --- |
```

Keep one row per product. Link to product-local evidence instead of copying
private data into the portfolio file.

## Experiment card

```markdown
# Experiment <id>: <name>

Status: proposed | staged | approved | running | observing | complete | stopped

- Observation and evidence:
- Hypothesis and mechanism:
- Segment:
- Intervention:
- Control or baseline:
- Primary metric:
- Guardrails:
- Sample or window:
- Attribution delay:
- Success rule:
- Failure rule:
- Stop rule:
- Cost and downside:
- Required authority:
- Canary:
- Result:
- Decision: supported | rejected | inconclusive | invalid
- Learning and next action:
```

## Funnel canary

```markdown
# Funnel canary: <path>

Run: <time and environment>
Actor: <test identity>
Source: <campaign or entry>

| Step | Expected | Actual | Evidence | Status |
| --- | --- | --- | --- | --- |

- Event dedupe result:
- Provider and first-party reconciliation:
- Recovery path checked:
- Remaining live boundary:
- Acquisition decision: pass | block
```

## Approval preview

```markdown
# Approval request: <action>

- Product:
- Provider tool:
- Acting identity and account:
- Audience or recipient set:
- Artifact hash and preview:
- Spend, currency, volume, and rate cap:
- Schedule and expiry:
- Claims evidence:
- Consent, suppression, privacy, and terms checks:
- Expected outcome and observation window:
- Rollback and kill condition:
- Known unknowns:

Approve only this exact action. Any material change requires a new approval.
```

## Loop run

```markdown
<timestamp> loop=<name> cursor=<cursor> checked=<n> qualified=<n>
staged=<n> executed=<n> authority=<reference-or-none> status=<status>
note="<decision, blocker, or no action>"
```

## Postmortem

```markdown
# Growth postmortem: <experiment or campaign>

- Intended outcome:
- Actual window and exposure:
- Data incidents:
- Primary result:
- Guardrail results:
- Full cost and contribution:
- Attribution and confidence limits:
- Decision:
- What changed in product context:
- What to repeat, change, or stop:
- Unresolved risk:
```
