# Finora Validation Quickstart

This guide covers the implemented Finora application and its core acceptance
scenarios.

## Prerequisites

- Node.js and npm versions supported by the installed Vite version
- A current desktop browser; verify mobile layouts with browser responsive
  emulation or a mobile device

## Start the Application

1. Install the dependencies from the repository root with `npm ci`.
2. Start the development server with `npm run dev`.
3. Open the local URL printed by the development server.

Expected result: the Finora dashboard loads, and the user can navigate between
Dashboard, Transactions, Budgets, Goals, and Settings.

## Validate Core Financial Flows

1. Add an income transaction of EUR 2,000 and an expense transaction of EUR
   500 in the current month.
2. Confirm that current balance is EUR 1,500, period income is EUR 2,000,
   period expenses are EUR 500, net savings are EUR 1,500, and savings rate
   is 75%.
3. Edit the expense to EUR 600 and confirm all affected totals and category
   spending update once.
4. Create a budget for the expense category with a EUR 550 monthly limit.
   Confirm EUR 600 spent, -EUR 50 remaining, and exceeded status.
5. Create a goal with a EUR 1,000 target and EUR 250 saved. Confirm 25%
   progress; update it to EUR 1,000 and confirm reached status.
6. Search for the expense and combine the search with type, category, and date
   filters. Clear filters and confirm that search remains active.
7. Delete the expense, cancel once to verify it remains, then confirm deletion
   and verify the dashboard and budget recalculate.

## Validate Persistence, Export, Themes, and Access

1. Add a transaction, budget, and goal; change theme and display currency.
2. Refresh or reopen the same browser and confirm saved records and
   preferences remain available.
3. Export transactions as CSV; open the file in a spreadsheet and verify
   headers, values, and correct handling of commas, quotes, and line breaks.
4. Check an empty export and confirm the application reports that there is no
   data rather than claiming a populated export succeeded.
5. Switch between light and dark themes and inspect dashboard charts, forms,
   dialogs, status colors, contrast, and focus states.
6. Use keyboard navigation to complete transaction create, edit, filter,
   delete-confirmation, and settings flows.
7. Inspect sign-in, sign-up, and logout; verify validation and clear demo-only
   messaging without implying real account security.

## Automated Checks

Run `npm run test -- --run`, `npm run typecheck`, `npm run lint`, and
`npm run build` for the unit/component suite and production checks. Run
`npm run test:e2e` for the browser transaction-and-persistence flow; install
the Playwright Chromium browser once with `npx playwright install chromium` if
it is not already available. On Windows, if Chrome is installed and the
Playwright browser download is unavailable, run
`$env:PLAYWRIGHT_CHANNEL='chrome'; npm run test:e2e`.

The automated suite covers financial totals, savings rates, category spending,
budget and goal progress, conjunctive filtering, exact minor-unit parsing,
record validation, CSV escaping, LocalStorage round-tripping and failures, and
transaction form validation/submission.

Latest verified results: 23 unit/component tests pass across 6 files; lint,
TypeScript typecheck, and production build pass; the Chrome browser test passes
transaction creation and persistence after reload.

A Chrome smoke test with 10,000 synthetic transactions verified dashboard
hydration in about 2.8 seconds on this development machine, transaction search
and filtering, and a 50-record page size. The dashboard had no horizontal
overflow at 375px, 768px, or 1280px after setting shared panels to shrink within
their responsive grid.

## Responsive Review

At phone, tablet, laptop, and desktop widths, complete dashboard review,
transaction creation and filtering, budget review, and goal review. Verify
that navigation and forms remain usable, charts stay legible, transaction
details/actions remain available, and no clipped content blocks core tasks.
