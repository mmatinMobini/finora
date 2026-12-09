# Finora Data Model

This document defines the domain records and derived states used by the
local-first dashboard. Persisted source records are authoritative; dashboard
totals, chart series, budget usage, and goal progress are derived from them.

## Shared Value Rules

- Every record has a stable identifier and creation/update timestamps where
  applicable.
- Monetary amounts are stored as integer minor units in the application's
  fixed base currency (EUR for the initial release). Input and display
  conversion must use shared currency-formatting and parsing rules; arithmetic
  must not use binary floating-point decimal amounts.
- Transaction amount, budget limit, and goal target must be positive. A
  transaction's type determines its sign in calculations.
- Calendar dates use a date-only representation and local calendar boundaries;
  timestamps are reserved for record metadata.
- User-entered text is trimmed and length-limited. Optional text may be empty.

## Entities

### Transaction

Represents one recorded cash inflow or outflow.

| Field | Type | Rules |
|---|---|---|
| `id` | string | Stable unique identifier |
| `description` | string | Required, non-blank |
| `amountMinor` | integer | Required, positive, safe integer |
| `type` | `income \| expense` | Required |
| `categoryId` | `CategoryId` | Required; category kind must match transaction type |
| `date` | ISO date string | Required, valid calendar date |
| `note` | string or absent | Optional |
| `isRecurring` | boolean | Optional; descriptive only, no automatic posting |
| `createdAt` | ISO timestamp | Record metadata |
| `updatedAt` | ISO timestamp | Updated on successful edit |

### Category

An application-owned classification. The initial catalog is fixed and contains
income categories Salary, Freelance, Business, Investment, Gift, Other and
expense categories Food, Shopping, Transportation, Entertainment, Bills,
Health, Education, Subscriptions, Housing, Other.

| Field | Type | Rules |
|---|---|---|
| `id` | `CategoryId` string union | Stable identifier from the supported catalog |
| `name` | string | User-facing label |
| `type` | `income \| expense` | Determines which transaction type may reference it |

Categories are not user-editable in the initial release. Their identifiers
remain stable across forms, filters, reports, and budgets.

`CategoryId` is a fixed union of the supplied category identifiers. Each
identifier maps to exactly one category name and transaction kind.

### Budget

Defines a spending limit for one expense category over a recurring calendar
period.

| Field | Type | Rules |
|---|---|---|
| `id` | string | Stable unique identifier |
| `categoryId` | expense `CategoryId` | Required |
| `limitMinor` | integer | Required, positive, safe integer |
| `period` | `weekly \| monthly \| yearly` | Required |
| `createdAt` | ISO timestamp | Record metadata |
| `updatedAt` | ISO timestamp | Updated on successful edit |

`spentMinor`, `remainingMinor`, `percentUsed`, and `status` are derived for the
current budget period from matching expense transactions. Remaining amount may
be negative. Status is `under-limit`, `at-limit`, or `exceeded`. Visual progress
is capped at 100% while the numeric percentage can exceed 100%.

### FinancialGoal

Tracks a manually maintained savings amount toward a target.

| Field | Type | Rules |
|---|---|---|
| `id` | string | Stable unique identifier |
| `name` | string | Required, non-blank |
| `targetMinor` | integer | Required, positive, safe integer |
| `savedMinor` | integer | Required, zero or positive, safe integer; defaults to zero |
| `targetDate` | ISO date string | Required, valid calendar date |
| `createdAt` | ISO timestamp | Record metadata |
| `updatedAt` | ISO timestamp | Updated on successful edit |

`percentComplete` and `status` are derived. Status is `in-progress` or `reached`;
the visual progress is capped at 100%, while `savedMinor` remains accurate if
it exceeds the target. Goal savings are not inferred from transactions.

### UserProfile

Local display information for the single-user experience.

| Field | Type | Rules |
|---|---|---|
| `displayName` | string | Optional, trimmed |
| `email` | string | Optional, validated only when supplied for the demo auth flow |

This entity does not establish a verified identity or secure account.

### AppPreferences

Locally retained display preferences.

| Field | Type | Rules |
|---|---|---|
| `theme` | `light \| dark` | Required; default `light` |
| `currency` | `EUR \| USD \| GBP` | Required; default `EUR`; display-formatting preference only, no conversion |
| `profile` | `UserProfile` | Local profile/display information |

### DemoAuthenticationState

Transient frontend presentation state; not a protected identity or credential.

| Field | Type | Rules |
|---|---|---|
| `status` | `signed-out \| signed-in-demo` | Defaults to `signed-out` |
| `displayName` | string or absent | Optional name presented in the shell |

Do not persist passwords or represent this state as server-authenticated.

## Persisted Application Envelope

Persist transactions, budgets, goals, and preferences in one versioned local
application envelope. Validate the envelope and records when loading. Missing
data yields documented defaults; malformed or unsupported data must surface a
recoverable error and must not be silently overwritten. Persistence failures
must leave in-memory state and user-facing feedback consistent with the failed
save.

## Derived Financial Rules

- Balance = all income `amountMinor` minus all expense `amountMinor`.
- Period income and expenses include records whose local calendar date is in
  the selected period.
- Net savings = period income minus period expenses.
- Savings rate = net savings divided by period income when period income is
  greater than zero; otherwise it is unavailable.
- Category spending sums only expense transactions for that category and
  selected period.
- Budget usage includes only matching expense transactions within the active
  weekly, monthly, or yearly calendar period.
- Goal percentage = saved amount divided by target amount; target must be
  positive. Display progress is capped at 100%.
- Search and filters are read-only projections over saved transactions. Search
  text remains active when other filters are cleared.

## State Transitions

- Transaction: create -> saved; saved -> edited after valid submission; saved
  -> deleted only after explicit user confirmation.
- Budget: create/update -> saved; calculated status transitions between
  `under-limit`, `at-limit`, and `exceeded` whenever relevant transactions or
  the active period changes.
- Goal: create/update -> saved; calculated status transitions from
  `in-progress` to `reached` when saved amount reaches target.
- Demo authentication: `signed-out` -> `signed-in-demo` after valid mock form
  submission; `signed-in-demo` -> `signed-out` on logout.
