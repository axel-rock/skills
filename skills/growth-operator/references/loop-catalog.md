# Loop catalog

Choose a loop only after measurement and the complete product path are sound.
Tune cadence to signal speed and volume. A check can run often while its action
trigger remains rare.

Every implemented loop must add its exact inputs, self-check, state, dedupe,
cooldown, stop rule, output owner, and action class.

## Rollout order

### Foundation

| Loop | Typical check | Acts when | Default output |
| --- | --- | --- | --- |
| Tracking QA | Daily or on release | An expected event is missing, duplicated, late, or malformed | Incident with affected decisions |
| Funnel canary | On release and before acquisition | The complete path fails or regresses | Blocker with exact failing step |
| Weekly growth review | Weekly | A material metric moves or a decision is due | One bottleneck and next experiment |
| Economics reconciliation | Weekly or monthly | Provider costs, revenue, or refunds do not reconcile | Variance report and hold on spend |

Start here. Downstream loops stop when tracking or the product path is invalid.

### Activation and retention

| Loop | Typical check | Acts when | Default output |
| --- | --- | --- | --- |
| Onboarding drop-off | Weekly | One step regresses with enough volume | One focused activation experiment |
| Time-to-value | Weekly | New users wait longer than the baseline | Delay diagnosis and test |
| Return-use | Weekly | Activated users do not return in the useful window | Retention hypothesis |
| Lifecycle message review | Monthly | A message is stale, weak, or causes harm | Draft revision, never an automatic send |
| Churn signal | Daily or weekly | A supported risk signal crosses its threshold | Bounded intervention draft |
| Failed payment | Daily | A recoverable billing failure appears | Provider-safe recovery proposal |

Do not contact a user without consent, suppression checks, cooldowns, and the
required external action authority.

### Conversion

| Loop | Typical check | Acts when | Default output |
| --- | --- | --- | --- |
| Landing-page regression | On release or weekly | Speed, tracking, or conversion regresses | Cause and repair proposal |
| Signup or checkout leak | Weekly | A funnel step drops against baseline | Experiment brief |
| Offer and proof review | Monthly | Objections or weak proof block conversion | Evidence-backed offer draft |
| Pricing and packaging | Quarterly or on strategy change | Research supports a material mismatch | Research and experiment proposal |

Price, offer, guarantee, checkout, and public claim changes require exact
approval and a rollback path.

### Acquisition

| Loop | Typical check | Acts when | Default output |
| --- | --- | --- | --- |
| Search opportunity | Weekly | A supported high-intent query lacks a useful answer | Up to three briefs |
| Content decay | Monthly | A useful page declines for a fixable reason | Refresh plan |
| Content reuse | Weekly | A strong source asset has not been adapted | Channel-native drafts |
| Social listening | Daily | A conversation has audience fit and a real help opportunity | Ranked threads and draft replies |
| Community contribution | Daily or weekly | A useful non-promotional answer fits the community | Draft contribution |
| Partner pipeline | Monthly | Audience overlap and mutual value are supported | Qualified partner brief |
| Directory discovery | Monthly | A credible relevant directory is missing the product | Prepared listing |
| Prospect discovery | Weekly | A public demand signal matches the target profile | Sourced candidate list |
| Ad fatigue | Every few days | Delivery and conversion data show real fatigue | New draft variants and staged recommendation |
| Paid search query review | Weekly | Enough data shows waste or new intent | Staged keyword changes |

Posts, replies, outreach, submissions, audience changes, and paid changes are
external effects. Default to previews and drafts.

### Monetization and compounding

| Loop | Typical check | Acts when | Default output |
| --- | --- | --- | --- |
| Upgrade intent | Weekly | A segment shows supported value and intent | Upgrade experiment |
| Referral readiness | Monthly | Retained users show satisfaction and natural sharing | Referral design or request draft |
| Review request | Weekly | A consented user reaches a real success moment | Honest request draft |
| Case-study sourcing | Monthly | A supported result and willing subject exist | Evidence collection brief |
| Experiment backlog | Weekly | New supported hypotheses exceed current capacity | Ranked next tests |
| Campaign postmortem | At campaign close | The observation window ends | Decision and reusable learning |

Do not manufacture reviews, testimonials, scarcity, or success. Incentives and
material relationships need clear disclosure.

## Cadence rules

- Match cadence to how fast the signal changes and how much volume exists.
- Separate `checked` from `acted` in every run log.
- A source outage, partial data, thin sample, open conflicting experiment, or
  failed canary normally means no action.
- One loop owns an action. Other loops can flag it but cannot duplicate it.
- Pause a loop when nobody reviews its output, it acts on noise, or it produces
  no useful decision across the agreed review period.

## Scheduling

The scheduler is an execution mechanism, not authority. The scheduled prompt
names the loop, product, state location, read sources, output location, cadence,
and stop behavior. External actions remain governed by the current runtime
grant on every run.

Document a per-loop off switch and a global kill switch. Test both before a
loop gains external effect authority.
