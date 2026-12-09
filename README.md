# Finora

Finora is a local-first personal finance dashboard for tracking income,
expenses, budgets, and savings goals. It is designed as a polished frontend
portfolio project: financial records are validated and stored in the current
browser, while the dashboard presents clear summaries and charts.

> **Data and authentication notice:** Finora does not connect to a bank, use a
> backend, or provide real account security. Financial data is stored in this
> browser's LocalStorage. The sign-in and sign-up screens are demonstration
> UI only. Clearing browser data or changing browsers/devices can remove or
> make the locally stored records unavailable. Export important data to CSV
> when you need a separate copy.

## Live demo

The dashboard is deployed on GitHub Pages:

<https://mmatinmobini.github.io/finora/>

Every push to `main` runs linting, the unit/component tests, and a production
build before publishing. See `.github/workflows/deploy.yml` for the pipeline.

## Features

- Dashboard showing balance, monthly income and expenses, savings, trends,
  spending categories, recent activity, budgets, and goals.
- Transaction create, edit, delete-with-confirmation, detail, search, and
  combined type/category/date filtering.
- Transaction history pagination, displaying up to 50 records per page.
- Income and expense categories with type-aware form validation.
- Category budgets with weekly, monthly, and yearly progress.
- Savings goals with target dates and progress indicators.
- Client-side CSV export of saved transaction records.
- Persistent light/dark theme, display currency (EUR, USD, GBP), and profile
  preferences. Currency selection changes formatting only; it does not
  convert stored amounts.
- Responsive navigation and layouts for small and large screens.
- Frontend-only sign-in/sign-up demonstration; passwords are not persisted.
- LocalStorage validation and user-visible recovery feedback for unreadable
  saved data or failed writes.

## Technology

- Vite, React, and TypeScript
- Tailwind CSS 4 with semantic light/dark theme tokens
- Radix UI primitives and reusable shadcn/ui-inspired components
- Recharts for charts and Lucide React for icons
- Zustand for shared finance state
- React Hook Form and Zod for typed form validation
- React Router for client-side routes
- Vitest, Testing Library, and Playwright for automated checks

## Getting Started

### Requirements

- Node.js compatible with the installed Vite version
- npm
- A modern browser

### Install and run

```bash
npm ci
npm run dev
```

Vite prints the local development address in the terminal. Open that address
in a browser; the default is usually `http://localhost:5173/`.

### Production build

```bash
npm run build
npm run preview
```

## Application Areas

| Area | Route | Purpose |
| --- | --- | --- |
| Dashboard | `/` | Financial summary, charts, recent transactions, budgets, and goals |
| Transactions | `/transactions` | Create and manage transaction records; search, filter, and export |
| Budgets | `/budgets` | Set category limits and review period spending |
| Goals | `/goals` | Create goals and update saved amounts and target dates |
| Settings | `/settings` | Change theme, display currency, and local profile details |
| Demo sign-in | `/sign-in` | Frontend-only sign-in demonstration |
| Demo sign-up | `/sign-up` | Frontend-only sign-up demonstration |

## Project Structure

```text
src/
  app/                  Application shell, route definitions, and app entry
  data/
    persistence/        LocalStorage adapter and stored-data validation
    store/              Zustand finance state and persistence-first actions
  domain/
    categories/         Shared income and expense category catalog
    finance/            Money, dates, calculations, selectors, CSV export
    schemas/            Zod validation schemas for records and forms
    types/              Shared domain models and unions
  features/
    auth/               Demo authentication screens
    budgets/            Budget creation and progress
    dashboard/          Summary cards, charts, and dashboard sections
    goals/              Goal creation, editing, and progress
    settings/            Theme, currency, and profile preferences
    transactions/       Transaction forms, list, filters, details, and export
  shared/
    components/         Reusable form fields, panels, dialogs, and states
    hooks/              Shared React hooks
    lib/                Shared presentation utilities
  styles/               Global styles and design tokens
tests/
  e2e/                  Playwright browser tests
```

The `specs/` directory contains the product specification, technical plan,
data model, UI behavior contract, implementation tasks, and validation
quickstart.

## Financial Data and Calculations

- Transaction amounts are stored as integer minor units (for example, EUR
  12.34 is stored as `1234`) to avoid floating-point arithmetic for money.
- Income increases the balance; expenses decrease it.
- Monthly net savings are income minus expenses. The savings rate is net
  savings divided by income when income is greater than zero.
- Budgets derive their spent, remaining, and percentage values from matching
  expense transactions in the selected period.
- Goal progress is derived from saved amount divided by target amount. The
  visual progress indicator is capped at 100%, while the saved amount remains
  unchanged.
- Financial rules and form/storage validation are centralized in `src/domain`
  and `src/data/persistence`, rather than being independently reimplemented
  in page components.

## Local Persistence

The finance store hydrates from the `finora:local-data` LocalStorage key. It
validates persisted data before using it and saves record changes before
updating the in-memory state. Invalid stored data is not silently overwritten;
the application displays an error and requires an explicit user action to
clear unreadable local data.

LocalStorage is tied to the browser profile and origin. It is not encrypted,
synced, backed up, or protected by the demo authentication UI. Do not use this
demo as a secure place to store sensitive financial information.

## Development and Validation

```bash
npm run lint
npm run typecheck
npm run test -- --run
npm run test:e2e
npm run build
```

The unit/component suite covers calculations, validation, filtering, CSV
escaping, persistence, and transaction form behavior. The Playwright test
covers creating a transaction and restoring it after a reload.

## Deployment

Finora is deployed to GitHub Pages from `main` with the workflow in
`.github/workflows/deploy.yml`. The production build is created with a
`/finora/` base path, and `dist/index.html` is copied to `dist/404.html` so
deep links such as `/finora/transactions` still load the client-side router.

If Playwright's bundled Chromium is unavailable but Google Chrome is installed
on Windows, run:

```powershell
$env:PLAYWRIGHT_CHANNEL='chrome'; npm run test:e2e
```

See `specs/001-personal-finance-dashboard/quickstart.md` for a manual checklist
covering transaction, budget, goal, persistence, export, theme, accessibility,
and responsive scenarios.
