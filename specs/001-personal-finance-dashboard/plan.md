# Implementation Plan: Finora Personal Finance Dashboard

**Branch**: `001-personal-finance-dashboard` | **Date**: 2026-10-19 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-personal-finance-dashboard/spec.md` and requested Vite, React, TypeScript, Tailwind CSS, shadcn/ui, Recharts, and Lucide React stack.

## Summary

Build Finora as a local-first, responsive single-page finance application. Use
validated domain records as the source of truth; centralize money/date
calculations and persist saved transactions, budgets, goals, and preferences
through one versioned local data-access boundary. Deliver core transaction
flows first, then compose dashboard visualizations, budgets, goals, export,
settings, and clearly labeled demo authentication from the same domain data.
Use the requested Vite/React/TypeScript and Tailwind/shadcn/ui foundations,
Recharts for charts, and Lucide React for icons. Package versions will be
resolved to mutually compatible stable releases at implementation time and
recorded in the dependency lockfile.

## Technical Context

**Language/Version**: TypeScript with strict checking; React 19 with matching React DOM; current stable Node.js LTS compatible with the selected Vite release

**Primary Dependencies**: Vite, React, Tailwind CSS v4, shadcn/ui, Recharts, Lucide React, React Router, Zustand, React Hook Form, Zod 4, and date-fns; use current mutually compatible stable releases and lock resolved versions

**Storage**: Browser LocalStorage through a versioned, validated persistence adapter; no remote service

**Testing**: Vitest and React Testing Library for unit/component behavior; Playwright for critical browser flows; TypeScript and production build checks

**Target Platform**: Modern evergreen desktop and mobile browsers

**Project Type**: Responsive frontend single-page web application

**Performance Goals**: Search, combined filtering, and dashboard summaries remain responsive for at least 10,000 locally stored transactions; common user interactions provide feedback without perceptible delay

**Constraints**: No backend, banking connection, payment service, real authentication, or remote financial data. EUR is the initial base currency; persisted financial amounts use exact integer minor units. Display preference supports EUR, USD, and GBP formatting only and does not perform conversion. All financial views must derive from shared calculation rules.

**Scale/Scope**: One local user profile per browser; five primary application sections plus sign-in/sign-up demo surfaces; fixed initial income and expense category catalogs

## Constitution Check

| Gate | Status | Design response |
|---|---|---|
| Product quality and user-centered value | PASS | Prioritize a financial overview and practical record-management workflows; avoid decorative or unrelated features. |
| Financial data integrity | PASS | Use typed transaction records, integer minor-unit amounts, centralized calculations, validated inputs, and one source of truth for charts and totals. |
| Local-first privacy and scope | PASS | Keep financial records in browser LocalStorage; no backend, banking integration, or real authentication is introduced. |
| Accessibility and responsive experience | PASS | Use semantic HTML and accessible shadcn/ui primitives; specify keyboard, focus, contrast, mobile, tablet, and desktop behavior. |
| Consistent themes and design language | PASS | Use semantic Tailwind theme tokens for intentional light and dark palettes and financial statuses. |
| Maintainability and reuse | PASS | Separate domain rules, feature components, persistence, validation, and shared UI; keep components focused. |
| Clear states and performance | PASS | Define loading/empty/error/success paths, destructive confirmation, and efficient derived calculations for growing lists. |
| Honest authentication | PASS | Treat authentication as transient frontend demo presentation with explicit limitations and no persisted credentials. |
| Progressive complexity | PASS | Establish transaction CRUD and calculations before dashboard aggregation, budgets, goals, export, and settings. |

No constitution violations or scope exceptions are required.

## Architecture Decisions

### Application and presentation

- Use Vite with React 19 and strict TypeScript as the browser application
  foundation. Install the matching React DOM release and verify the chosen
  Recharts and shadcn/ui component recipes against that React version.
- Use React Router for the requested dashboard, transactions, budgets, goals,
  settings, sign-in, and sign-up routes. The common application shell owns
  responsive navigation and active-section state.
- Use Tailwind CSS with semantic CSS custom properties for surfaces, text,
  borders, focus, and chart/financial states. Configure shadcn/ui as the sole
  component-system foundation; do not add another full UI library.
- Use Recharts for the income/expense comparison, category breakdown, and
  monthly trends. Chart inputs must come from shared finance selectors and
  maintain accessible text summaries and readable theme-aware labels.
- Use Lucide React for consistent, meaningfully labeled interface icons.

### Domain and state

- Define domain entities and unions in TypeScript as described in
  [data-model.md](data-model.md). The supported category catalog is static and
  strongly typed.
- Keep transactions, budgets, goals, and user preferences in one typed
  Zustand domain store. This app's financial data is shared across six routes
  and drives derived charts and budget states, so selector-based subscriptions
  avoid making unrelated screens rerender on every change. Keep dialog state,
  active input drafts, transient filters, toast state, and demo authentication
  state ephemeral unless a preference explicitly requires persistence.
- Derive summaries, category totals, monthly series, budget status, goal
  progress, and filtered results through centralized pure selectors. Do not
  store derived totals as a second source of truth.
- Use integer minor units for stored and calculated monetary amounts. Parse
  and validate decimal user input at form boundaries, format values through a
  shared currency utility, and reject unsafe or non-finite amounts.

### Persistence and validation

- Isolate LocalStorage access in a versioned persistence adapter. The adapter
  owns load, validate, save, migration, remove/reset, and recoverable error
  behavior; React components must not access LocalStorage directly.
- Validate loaded records and form submissions against shared Zod 4 schemas.
  Invalid persisted payloads must not be silently replaced by empty defaults;
  expose a recoverable error and preserve the original stored data for
  recovery or explicit reset.
- Route successful domain changes through store actions that update in-memory
  state only when persistence succeeds. Present save errors rather than
  success-shaped fallback states.
- Use React Hook Form with typed Zod resolvers for transaction, budget, goal,
  and mock auth forms. Keep forms focused and reuse shared field/error
  components.
- Use local date-only values and centralized date helpers for month, week,
  year, and previous-period boundaries; do not derive financial periods from
  UTC timestamps.

### Feature composition

- Build dashboard sections as independent summary, trend chart, category
  chart, recent transaction, budget progress, and goal progress components.
- Build transaction entry, search, filters, details, list/table/card, and
  delete-confirmation as focused reusable parts. Show compact transaction
  cards on small screens and an expanded table on larger screens.
- Treat budgets as category/period limits with current-period spending derived
  from matching expense transactions. Treat goal saved amounts as explicitly
  maintained values, separate from transaction sums.
- Generate CSV entirely in the browser using a utility with stable columns,
  quote escaping, and clear empty/success/failure feedback.
- Keep demo authentication state ephemeral and clearly identified as a
  frontend-only presentation; it must never claim local data is secured by
  sign-in.

### Design tokens and accessibility

- Define semantic light and dark tokens for background, surfaces, text,
  borders, focus, muted content, and chart series. Avoid scattering raw
  palette values through feature components.
- Reserve soft emerald and rose/coral for financial meaning while pairing
  color with text labels, signs, or icons. Use tabular numeric formatting for
  aligned amounts.
- Prefer shadcn/ui accessible primitives for dialogs, forms, menus, tabs,
  sheets, alerts, tables, and tooltips; verify keyboard operation and focus
  return for overlays.
- At narrow widths, adapt navigation, card grids, charts, forms, and filters
  instead of shrinking desktop layouts or relying on page-wide horizontal
  scrolling.

### Verification

- Test pure finance calculations, period boundaries, filtering, validation,
  CSV escaping, persistence loading/saving/migration, and failure behavior
  independently.
- Test key accessible interactions and responsive state transitions with
  component tests; cover transaction CRUD, budget/goal progress, persistence
  after reload, theme selection, and demo authentication in browser-level
  flows.
- Run strict type checking, focused tests, full unit/component tests, and a
  production build before delivery. See [quickstart.md](quickstart.md).
- Resolve current stable package releases as a compatible set during setup,
  especially React with Recharts and shadcn/ui; record exact resolutions in the
  lockfile and verify them with typecheck, tests, and build.

### Implementation Sequence and Dependencies

1. **Application foundation**: initialize the requested stack, strict
   TypeScript, theme tokens, accessible shared primitives, routes, and
   responsive shell. This unblocks every feature.
2. **Domain and persistence foundation**: implement typed entities, category
   catalogs, validation schemas, exact monetary/date helpers, calculation
   selectors, versioned LocalStorage adapter, and test fixtures. Depends on
   the application foundation and is the prerequisite for financial features.
3. **Transaction management**: implement add/edit/delete/details, search,
   combined filters, responsive list presentations, and empty/error states.
   Depends on validated domain and persistence operations.
4. **Dashboard and analytics**: build summary cards, monthly statistics,
   category and income/expense charts, and recent activity from shared
   selectors. Depends on transaction records and tested calculations.
5. **Budgets and goals**: implement budget/goal forms, persistence, derived
   progress, statuses, and empty states. Depends on the domain/persistence
   foundation; budget calculations additionally depend on transaction data.
6. **Preferences, export, and demo auth**: add settings and persistent theme
   and display-currency preferences, CSV export, and explicitly mock
   sign-in/sign-up/logout. These can proceed after the application foundation;
   export and settings depend on domain/persistence APIs.
7. **Integration and quality pass**: validate browser reload persistence,
   accessibility, light/dark charts, mobile/tablet layouts, large transaction
   lists, and all failure/empty/success states. Depends on all user-facing
   features being integrated.

## Project Structure

### Documentation (this feature)

```text
specs/001-personal-finance-dashboard/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui-behavior.md
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── providers.tsx
├── features/
│   ├── auth/
│   ├── dashboard/
│   ├── transactions/
│   ├── budgets/
│   ├── goals/
│   └── settings/
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── ui/
├── domain/
│   ├── finance/
│   ├── categories/
│   ├── schemas/
│   └── types/
├── data/
│   ├── persistence/
│   └── store/
├── styles/
│   └── globals.css
└── main.tsx

tests/
├── unit/
├── components/
└── e2e/
```

`shared/ui` contains shadcn/ui primitives; `shared/components` contains
cross-feature patterns. Each `features` directory owns its page-level
components and feature interactions. Financial rules and type definitions live
outside presentation components under `domain`; persistence and global
financial state live under `data`. Tests are colocated with their subject
where useful, with browser-level flows under `tests/e2e`.

**Structure Decision**: Single frontend application with feature-oriented
folders and separate domain, persistence, state, and shared UI layers. No
backend or second project is part of this scope.

## Complexity Tracking

No constitution violations requiring justification.
