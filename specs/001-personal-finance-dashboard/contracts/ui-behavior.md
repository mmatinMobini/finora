# Finora User-Facing Behavior Contract

Finora exposes no remote API or backend contract in its initial release. This
document records user-visible behavior that pages and reusable features must
share.

## Navigation and Routes

| Route | Purpose | Access presentation |
|---|---|---|
| `/sign-in` | Frontend-only sign-in | Public demo entry |
| `/sign-up` | Frontend-only sign-up | Public demo entry |
| `/` | Financial overview | Demo application shell |
| `/transactions` | Search, filter, inspect, and maintain transactions | Demo application shell |
| `/budgets` | Create and review category budgets | Demo application shell |
| `/goals` | Create and review financial goals | Demo application shell |
| `/settings` | Theme, currency, and local profile preferences | Demo application shell |

The shell identifies the active destination and adapts navigation to viewport
size. Demo authentication is a presentation flow only and does not secure
locally stored records.

## Shared Interaction Rules

- Monetary inputs reject blank, malformed, zero, negative, and out-of-range
  values. Errors are associated with their fields and announced accessibly.
- A successful create or edit updates persisted source records before showing
  success feedback. A failed persistence operation is reported as a failure.
- Deletion requires a confirmation dialog naming the action; cancelling leaves
  source data unchanged.
- Search text and type, category, and date filters combine conjunctively.
  Clearing filters preserves search text.
- Empty data, no search matches, and no filter matches are distinct states with
  appropriate recovery actions.
- User-facing values and charts derive from the shared transaction model and
  calculation rules in `../data-model.md`.

## Responsive and Accessible Behavior

- Core actions remain available on mobile, tablet, and desktop without
  content-clipping or forced wide-table interaction.
- Transaction lists may change presentation between tabular and compact
  layouts, but expose the same transaction information and actions.
- Forms, dialogs, filters, navigation, and charts have accessible names,
  keyboard operation, logical focus order, and visible focus indication.
- Financial meaning is conveyed by text, labels, or symbols in addition to
  color. Both themes maintain readable chart labels and controls.

## Export

CSV export is a user-initiated client-side action over all saved transactions,
not just the current search/filter result. It includes the fields listed in
the feature specification, safely represents special CSV characters, and
reports either successful creation or that there is no data to export.
