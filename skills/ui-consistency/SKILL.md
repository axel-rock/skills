---
name: ui-consistency
description: "Audit rendered UI states against implementation to catch visual or interaction drift."
---

# UI consistency

Find why individually reasonable screens fail to feel like one product. Tie each
finding to a visible consequence and concrete evidence. A list of aesthetic
preferences is not an audit.

## Establish the intended system

Read the product's design rules and the user's accepted choices. Identify its
strongest existing screen as a comparison point when appropriate. Preserve
intentional differences: a compact toolbar need not match a form button, and a
roadmap page may deliberately show future work.

Map the surfaces and important states before sampling: entry, main task,
settings, secondary panels, overlays, loading, empty, error and recovery. Include
narrow layouts and alternate themes where supported. State which states are
rendered, source-inspected or inaccessible. A fixture proves presentation, not a
provider connection or authenticated production flow.

## Compare equivalents, then trace differences

Start with elements that serve the same purpose on different screens. Compare
geometry, typography, emphasis, content density and behavior together:

- Shell widths, header baselines, content edges, footer rows and scroll ownership.
- Text roles, font weight, line height, metadata size and actual contrast.
- Control heights, padding, icons, borders, radius, hover, focus and disabled states.
- Status, error, confirmation and recovery treatments.
- Navigation, Back, reload, focus restoration, keyboard use and responsive changes.
- The same content rendered in different places, such as Markdown or file previews.

Follow a difference from screenshot to computed style to its owning rule. Search
for duplicate definitions, conflicting selectors, missing tokens, browser defaults,
fixed offsets and mismatched breakpoints. A hardcoded value is not inherently a
bug; show where it violates a useful invariant. For example, a floating action
positioned against a fixed composer height may overlap a queue that changes that
height.

Test state transitions, not only attractive resting screens. Open a long list,
show an error, resize an open panel, navigate away and back, and use the keyboard.
Look for controls that imply capabilities that do not exist, or technical copy
that prevents an ordinary user from knowing what to do next.

## Separate presentation from architecture

Inspect component ownership, shared styles, routing, lifecycle and data flow.
Explain how a structural weakness produces an observed problem. Do not diagnose
framework misuse from a large file, global CSS or DOM access alone.

When evaluating a migration, distinguish what the framework would provide from
what still requires product work. Verify current official documentation. Account
for deployment, existing URLs, authentication, streaming, state restoration and
migration cost. A framework switch does not establish a design system.

Prefer the smallest useful shared rule. Reuse semantic CSS, existing components,
layouts and native controls before proposing wrappers. Extract a component when
it owns repeated behavior or a stable product concept, not merely repeated tags.

## Report a fixable inventory

For each distinct finding, state:

- Where it occurs and what the user notices.
- The evidence and whether it was observed or inferred from code.
- The intended outcome, with impact sufficient to choose an order.

Group symptoms with the same cause. Keep verified defects separate from design
judgments and incomplete capabilities. Do not inflate the count with theoretical
problems or call a partial sample exhaustive. Include the coverage limits.

Lead with the main diagnosis and a practical fix order. If asked to review first,
stop at findings. If fixes are authorized, preserve the inventory so each item
ends as fixed and verified, intentionally retained, or explicitly unresolved.
Verify the resulting flows and shared rules, not only the changed screenshot.
