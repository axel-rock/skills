# Measurement and economics

Use this reference before selecting a bottleneck, launching an experiment,
spending money, or reporting a result.

## Define the outcome chain

Map the smallest observable chain from exposure to product value:

```text
source -> qualified visit -> start -> first value -> return -> pay -> refer
```

Define every event in plain language. Record who or what emits it, where it is
stored, its dedupe key, and the expected delay. Do not use the same name for an
intent, a provider acknowledgement, and a completed outcome.

Choose:

- one primary metric tied to the current bottleneck;
- guardrails for quality, cost, user harm, and downstream value;
- diagnostic metrics that explain movement but do not decide the result.

## Trust the path before the dashboard

Run a canary through the complete path before acquisition. Check:

- correct public URL and intended audience;
- usable load and interaction time;
- main action and recovery from visible errors;
- one event at each expected step, with no duplicate;
- campaign and referral parameters survive the path;
- first useful product result is actually delivered;
- payment, receipt, subscription, or activation state when relevant;
- consent, privacy, and suppression controls;
- provider and first-party totals can be reconciled.

A rendered page is not a funnel test. If a real transaction is unsafe or
costly, use the provider's supported test mode and state the remaining live
boundary.

## Baseline and sample quality

Record the date range, segment, traffic source, sample count, current rate, and
known tracking changes. Compare like with like. Check seasonality, attribution
delay, product releases, channel-mix changes, and repeated users before calling
a movement real.

With sparse data, extend the window or use qualitative evidence. Do not report
statistical certainty from a handful of visits or sales. A first sale proves
that one path completed. It does not prove durable demand, profitability, or
channel incrementality.

## Unit economics

For a paid or commercial action, calculate contribution rather than gross
revenue:

```text
net revenue
- discounts and credits
- payment and marketplace fees
- taxes collected or borne
- refunds, returns, and chargebacks
- fulfillment, hosting, model, tool, and support cost
- acquisition and partner cost
= contribution before fixed overhead and labor
```

Also record labor or review time, even when it is excluded from accounting
profit. State whether the number is realized, estimated, or forecast.

For subscriptions, separate first-payment contribution from expected lifetime
value. Do not use lifetime value to justify current acquisition spend until
retention evidence supports it.

For a portfolio, keep economics in each product's currency and accounting
boundary. Convert only in the aggregate view and record the rate and date.

## Attribution

Treat channel dashboards as claims from one source. Reconcile them with
first-party events, payment or subscription records, and a bounded attribution
model. Preserve unknown and direct traffic instead of forcing every outcome to
a campaign.

Use holdouts, geo splits, time splits, or other incrementality tests when the
decision needs causal evidence and volume permits it. Otherwise say that the
result is attributed, not proven incremental.

Do not compare paid and organic channels only by click cost. Include audience
quality, conversion delay, margin, repeat use, and the cost of producing or
buying distribution.

## Experiment record

Before the test, write:

- observation;
- hypothesis;
- target segment;
- intervention and control or baseline;
- primary metric and guardrails;
- sample or time window;
- expected attribution delay;
- success, failure, and stop rules;
- implementation and tracking canary;
- cost and action authority.

After the test, write:

- actual exposure and outcome counts;
- data-quality incidents;
- primary and guardrail results;
- confidence and important alternative explanations;
- supported, rejected, inconclusive, or invalid decision;
- rollback, promotion, or next experiment.

Never stop a test at the first favorable point without a predeclared sequential
rule. Never hide a failed guardrail behind a better primary metric.
