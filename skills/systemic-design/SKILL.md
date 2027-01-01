---
name: systemic-design
description: "Design unified primitives, user-agent parity, cursor pagination, and real app integration instead of patches or caps."
---

# Systemic design

Fix the underlying primitive and simplify the system. Adding a patch, duplicate pipeline, or manual workaround multiplies maintenance and fails again on the next case.

## 1. Unify primitives instead of patching symptoms

- Check existing modules, routes, and written product goals before creating a new subsystem, table, or telemetry pipe. Reuse or extend the single owner rather than duplicating state or pipelines across chat, background checks, and views.
- Solve classes of problems with general primitives (generic web fetch, general routines, general entity resolution) instead of one-off site adapters, single-use features, or brittle keyword matchers.
- Keep product code generic for every customer; never hardcode the owner's personal name, domain, or account quirks into application logic or PRs.

## 2. Enforce user-agent parity

- Give the product's in-app agent clean tools with sharp descriptions for everything a user (or coding agent) can do, instead of fixing user data manually from the shell or piling scripted prompt instructions onto missing capabilities.
- Remove blockers so the product agent searches available data and tools before saying it cannot do something.

## 3. Avoid friction gates, arbitrary caps, and crons

- Enforce security and permissions at the source (data access, tenancy, idempotency) rather than crippling day-one UX with approval buttons, draft-only CTAs, or excessive opt-in gates. Replace approval prompts on reversible user-requested actions with immediate execution plus undo.
- Paginate with cursors or streaming instead of inventing unapproved hard caps (character limits, card counts, daily dollar or token ceilings, arbitrary minute cutoffs) or dumping unbounded lists.
- Prefer real events, webhooks, and subscriptions over periodic crons and polling loops.

## 4. Integrate into the real app and honor architecture locks

- Wire features directly into the live app, real data graph, and shared components; standalone demos that ignore integration do not count as shipped.
- Never silently drop an explicit architectural constraint (target framework, 3D vs 2D rendering, self-hosted or zero-vendor boundary). If a constraint appears impossible, surface the trade-off before pivoting.
