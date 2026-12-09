# Tasks: Finora Personal Finance Dashboard

**Input**: Design documents from `specs/001-personal-finance-dashboard/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/ui-behavior.md`

**Tests**: No separate test tasks are included because the specification does not request a TDD workflow. Each story includes an independently verifiable acceptance criterion; implementation must still add appropriate automated tests as part of its feature work, consistent with `plan.md`.

**Organization**: Setup and shared foundations precede seventeen independently traceable user-story phases, followed by integration and quality work. Task IDs are sequential.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the requested single frontend application foundation and confirm compatible dependency versions.

- [X] T001 Initialize the Vite React TypeScript application and npm scripts in `package.json`, `index.html`, `src/main.tsx`, and `src/app/App.tsx`; use current compatible stable releases and commit the generated `package-lock.json`.
- [X] T002 Configure strict TypeScript, Vite path aliases, Tailwind CSS v4, and shadcn/ui Vite integration in `tsconfig.json`, `tsconfig.app.json`, `vite.config.ts`, `components.json`, and `src/styles/globals.css`.
- [X] T003 Add React Router, Recharts, Lucide React, Zustand, React Hook Form, Zod 4, date-fns, Vitest, React Testing Library, and Playwright dependencies with compatible versions in `package.json` and `package-lock.json`.
- [X] T004 Configure test, typecheck, lint, and browser-test scripts plus Vitest and Playwright settings in `package.json`, `vitest.config.ts`, `playwright.config.ts`, and `eslint.config.js`; verify installed peer compatibility, TypeScript checking, tests, and a production build.

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Implement shared domain, persistence, navigation, and UI prerequisites required by all user stories.

**Checkpoint**: Complete this phase before beginning user-story work.

- [X] T005 [P] Define strict shared entity types and discriminated unions for Transaction, Category, Budget, FinancialGoal, UserProfile, AppPreferences, DemoAuthenticationState, and the persisted application envelope in `src/domain/types/index.ts`, following `data-model.md`.
- [X] T006 [P] Define the fixed income and expense category catalog and typed lookup helpers in `src/domain/categories/categories.ts`; include exactly Salary, Freelance, Business, Investment, Gift, Other and Food, Shopping, Transportation, Entertainment, Bills, Health, Education, Subscriptions, Housing, Other.
- [X] T007 Implement shared Zod schemas in `src/domain/schemas/records.ts`; enforce “description: Required, non-blank”, “amountMinor: Required, positive, safe integer”, “category kind must match transaction type”, “date: Required, valid calendar date”, “limitMinor: Required, positive, safe integer”, “name: Required, non-blank”, “targetMinor: Required, positive, safe integer”, “savedMinor: Required, zero or positive, safe integer; defaults to zero”, and valid enum values for periods and preferences.
- [X] T008 Implement exact minor-unit parsing/formatting, EUR/USD/GBP display formatting, date-only calendar boundaries, and period-range helpers in `src/domain/finance/money.ts` and `src/domain/finance/dates.ts`.
- [X] T009 Implement pure shared selectors for balance, period income/expenses, net savings, savings rate, category spending, budget status, goal progress, and transaction filtering in `src/domain/finance/calculations.ts` and `src/domain/finance/selectors.ts`; derived values must not be stored as a second source of truth.
- [X] T010 Implement the versioned LocalStorage adapter, envelope validation, load/save/remove/reset operations, safe defaults for missing data, and explicit recoverable parse/write errors in `src/data/persistence/local-storage.ts` and `src/data/persistence/migrations.ts`; malformed or unsupported data must not be silently overwritten.
- [X] T011 Implement typed Zustand domain state and persistence-first actions in `src/data/store/finance-store.ts`; update in-memory records only after successful saves and keep modal, search, filter, toast, and demo-auth state outside persisted financial records.
- [X] T012 Create shared semantic light/dark design tokens, responsive application shell, accessible navigation, route placeholders, and reusable feedback/empty/error components in `src/styles/globals.css`, `src/app/router.tsx`, `src/app/AppShell.tsx`, `src/shared/components/FeedbackState.tsx`, and `src/shared/components/EmptyState.tsx`.
- [X] T013 Add shared accessible shadcn/ui field, form-error, confirmation-dialog, and financial-status primitives in `src/shared/components/FormField.tsx`, `src/shared/components/FormError.tsx`, `src/shared/components/ConfirmDialog.tsx`, and `src/shared/components/FinancialStatus.tsx`.

## Phase 3: User Story 1 - Understand My Financial Overview (Priority: P1) 🎯 MVP

**Goal**: Present a clear current financial position with an honest first-use empty state.

**Independent Test**: Open the dashboard with no saved data and confirm it explains how to begin without fabricated figures; with known saved transactions, confirm displayed summary values equal the shared calculation selectors.

### Implementation for User Story 1

- [X] T014 [P] [US1] Build balance, income, expense, net-savings, and savings-rate summary cards with clear hierarchy in `src/features/dashboard/FinancialSummary.tsx`.
- [X] T015 [P] [US1] Build an honest first-use dashboard empty state and a responsive recent-transaction section in `src/features/dashboard/DashboardEmptyState.tsx` and `src/features/dashboard/RecentTransactions.tsx`.
- [X] T016 [US1] Compose the dashboard route from shared selectors and sections in `src/features/dashboard/DashboardPage.tsx` and connect `/` in `src/app/router.tsx`.

**Checkpoint**: Dashboard totals use centralized calculations and the no-data state does not imply fabricated balances.

## Phase 4: User Story 2 - Add Income (Priority: P1)

**Goal**: Record valid income with matching income categories and update persisted financial state.

**Independent Test**: Add a positive salary transaction with a valid date and verify it is saved, listed, and increases income and balance by its exact amount; invalid input leaves records unchanged.

### Implementation for User Story 2

- [X] T017 [P] [US2] Implement the transaction form with required non-blank description, positive safe-integer minor-unit amount, `income` type, matching income category, valid date, optional note, and optional recurring boolean in `src/features/transactions/TransactionForm.tsx` and `src/domain/schemas/transaction-form.ts`.
- [X] T018 [US2] Implement income creation submission through the persistence-first store action with accessible field errors and success/failure feedback in `src/features/transactions/TransactionEditor.tsx`.
- [X] T019 [US2] Add income-category selection, transaction creation entry point, and saved-income list integration in `src/features/transactions/TransactionPage.tsx` and `src/features/transactions/TransactionList.tsx`.

**Checkpoint**: Valid income is persisted and its amount is reflected once in the shared balance and income selectors.

## Phase 5: User Story 3 - Add an Expense (Priority: P1)

**Goal**: Record valid expenses and classify them consistently for spending summaries and budgets.

**Independent Test**: Add a positive expense in Food with a valid date and verify balance decreases, period expenses increase, and Food spending increases; zero, negative, missing, or malformed amounts are rejected.

### Implementation for User Story 3

- [X] T020 [P] [US3] Extend transaction form validation and category choices to require an `expense` type with a matching expense category from the fixed catalog in `src/features/transactions/TransactionForm.tsx` and `src/domain/schemas/transaction-form.ts`.
- [X] T021 [US3] Implement expense creation through the shared store action, preserving positive stored amounts and applying transaction type only in calculation selectors in `src/features/transactions/TransactionEditor.tsx`.
- [X] T022 [US3] Ensure expense categories display consistently in transaction rows and category labels in `src/features/transactions/TransactionList.tsx` and `src/domain/categories/categories.ts`.

**Checkpoint**: Income and expenses share one validated model, while expense amounts reduce balance and contribute only to expense totals.

## Phase 6: User Story 4 - Edit a Transaction (Priority: P1)

**Goal**: Correct saved transactions without duplication or partial mutation.

**Independent Test**: Edit a transaction's amount, type, category, and date, save it, and verify every affected selector changes once; invalid edits and cancellation preserve original data.

### Implementation for User Story 4

- [X] T023 [US4] Implement edit-mode form initialization and validation using “description: Required, non-blank”, “amountMinor: Required, positive, safe integer”, matching transaction/category type, valid date, optional note, and optional recurring boolean in `src/features/transactions/TransactionForm.tsx`.
- [X] T024 [US4] Implement atomic transaction update preserving the stable ID and original record when validation or persistence fails in `src/data/store/finance-store.ts` and `src/features/transactions/TransactionEditor.tsx`.
- [X] T025 [US4] Add accessible edit actions and cancel behavior to transaction detail and list surfaces in `src/features/transactions/TransactionDetails.tsx` and `src/features/transactions/TransactionList.tsx`.

**Checkpoint**: Editing replaces the prior record, preserves identity, and recalculates all derived figures from the updated record.

## Phase 7: User Story 5 - Delete a Transaction (Priority: P1)

**Goal**: Remove a transaction only after explicit confirmation and recalculate affected views.

**Independent Test**: Start deletion, cancel and confirm the record remains; reopen deletion, confirm, and verify the record disappears with balance and category totals updated.

### Implementation for User Story 5

- [X] T026 [US5] Build a transaction-specific destructive confirmation dialog that identifies the selected transaction and supports keyboard cancellation in `src/features/transactions/DeleteTransactionDialog.tsx`.
- [X] T027 [US5] Connect confirmation to persistence-first deletion and explicit success/failure feedback in `src/features/transactions/TransactionPage.tsx` and `src/data/store/finance-store.ts`.
- [X] T028 [US5] Ensure deleted records disappear from the current list and all derived selectors, including dashboard and future budget calculations, in `src/domain/finance/selectors.ts` and `src/features/transactions/TransactionList.tsx`.

**Checkpoint**: Cancel is non-destructive; confirmed deletion updates source data and every derived view.

## Phase 8: User Story 6 - Find and Review a Transaction (Priority: P1)

**Goal**: Locate transactions quickly and inspect all supplied record details.

**Independent Test**: Search a known description among multiple saved records and open its details; a nonmatching search yields a recovery state.

### Implementation for User Story 6

- [X] T029 [P] [US6] Implement case-insensitive transaction search over description, note, and category label in `src/domain/finance/filter-transactions.ts`.
- [X] T030 [P] [US6] Build an accessible transaction-details view showing description, amount, type, category, date, optional note, and optional recurring indicator in `src/features/transactions/TransactionDetails.tsx`.
- [X] T031 [US6] Add search input, transaction selection/details opening, and distinct no-search-results and no-transactions states in `src/features/transactions/TransactionPage.tsx` and `src/features/transactions/TransactionList.tsx`.

**Checkpoint**: Search narrows the list without mutating records, and details show each present field.

## Phase 9: User Story 7 - Filter Transactions (Priority: P1)

**Goal**: Combine transaction type, category, and date filters and clear them without losing search.

**Independent Test**: Apply all three filters together and verify only records satisfying every criterion remain; clear filters and verify search text remains active.

### Implementation for User Story 7

- [X] T032 [P] [US7] Implement conjunctive type, category, start-date, and end-date filtering with validated local date boundaries in `src/domain/finance/filter-transactions.ts`.
- [X] T033 [P] [US7] Build responsive accessible type/category/date filter controls using the fixed category catalog in `src/features/transactions/TransactionFilters.tsx`.
- [X] T034 [US7] Integrate search and filter state, clear-filter behavior that preserves search, and a filter-specific no-results state in `src/features/transactions/TransactionPage.tsx`.

**Checkpoint**: Combined filtering is read-only, and empty filtered results remain distinguishable from empty history.

## Phase 10: User Story 8 - Understand Monthly Spending (Priority: P1)

**Goal**: Explain monthly cash flow, category spending, and prior-month movement with coherent charts.

**Independent Test**: Provide records across at least three months and five categories; selected-month statistics and previous-month comparison match independently computed totals in both themes and narrow layouts.

### Implementation for User Story 8

- [X] T035 [P] [US8] Implement previous-equivalent-calendar-month comparison selectors and selected-month category totals in `src/domain/finance/monthly-statistics.ts`.
- [X] T036 [P] [US8] Build the income-versus-expenses Recharts visualization with accessible textual summary and theme-aware labels in `src/features/dashboard/IncomeExpenseChart.tsx`.
- [X] T037 [P] [US8] Build category-spending and monthly income/expense trend Recharts visualizations using shared selectors in `src/features/dashboard/CategorySpendingChart.tsx` and `src/features/dashboard/MonthlyTrendChart.tsx`.
- [X] T038 [US8] Add selected-month control, previous-period comparisons, monthly statistics, responsive chart layout, and no-activity states in `src/features/dashboard/MonthlyStatistics.tsx` and `src/features/dashboard/DashboardPage.tsx`.

**Checkpoint**: All chart and summary values derive from the same transaction model and remain understandable in both themes.

## Phase 11: User Story 9 - Create a Budget (Priority: P2)

**Goal**: Create a category spending limit with a supported period.

**Independent Test**: Create a positive monthly Food budget and verify it is saved and shown with current-period matching expense spending; invalid category, limit, or period is rejected.

### Implementation for User Story 9

- [X] T039 [P] [US9] Build the budget form and schema requiring an expense category, “limitMinor: Required, positive, safe integer”, and `weekly | monthly | yearly` period in `src/features/budgets/BudgetForm.tsx` and `src/domain/schemas/budget.ts`.
- [X] T040 [US9] Implement persistence-first budget creation and accessible validation/success/failure feedback in `src/features/budgets/BudgetEditor.tsx` and `src/data/store/finance-store.ts`.
- [X] T041 [US9] Build the budget page with category/period labels and a useful no-budgets state in `src/features/budgets/BudgetsPage.tsx` and connect `/budgets` in `src/app/router.tsx`.

**Checkpoint**: Valid budgets persist and budget categories cannot reference income categories.

## Phase 12: User Story 10 - Track Budget Progress (Priority: P2)

**Goal**: Show current spending, remaining limit, usage, and over-limit state.

**Independent Test**: Add matching expenses below, at, and above a budget limit and verify amount, percentage, remaining funds, and under/at/exceeded state.

### Implementation for User Story 10

- [X] T042 [P] [US10] Implement active weekly, monthly, and yearly budget-period ranges and exact matching-expense usage in `src/domain/finance/budget-progress.ts`.
- [X] T043 [P] [US10] Build responsive budget progress cards with spent, remaining, percentage, capped visual progress, and explicit reached/exceeded labels in `src/features/budgets/BudgetProgressCard.tsx`.
- [X] T044 [US10] Integrate progress selectors on the budget page and dashboard, recalculating after relevant transaction create/edit/delete in `src/features/budgets/BudgetsPage.tsx` and `src/features/dashboard/BudgetHighlights.tsx`.

**Checkpoint**: Budget totals include only matching expense records in the active period; negative remaining funds and exceeded status are explicit.

## Phase 13: User Story 11 - Create a Financial Goal (Priority: P2)

**Goal**: Save a named target, current saved amount, and target date.

**Independent Test**: Create a goal with a valid name, positive target, optional zero-default saved amount, and valid date; verify it is persisted and displayed.

### Implementation for User Story 11

- [X] T045 [P] [US11] Build the goal form and schema requiring “name: Required, non-blank”, “targetMinor: Required, positive, safe integer”, “savedMinor: Required, zero or positive, safe integer; defaults to zero”, and a valid target date in `src/features/goals/GoalForm.tsx` and `src/domain/schemas/goal.ts`.
- [X] T046 [US11] Implement persistence-first goal creation with accessible validation and save feedback in `src/features/goals/GoalEditor.tsx` and `src/data/store/finance-store.ts`.
- [X] T047 [US11] Build the goals page with a useful no-goals state and connect `/goals` in `src/features/goals/GoalsPage.tsx` and `src/app/router.tsx`.

**Checkpoint**: Goal records persist independently from transactions and use the specified saved-amount default.

## Phase 14: User Story 12 - Track Goal Progress (Priority: P2)

**Goal**: Display a goal's current amount, target, date, percent complete, and reached state.

**Independent Test**: Update a goal's saved amount below, at, and above its target; verify percentages, reached status, and capped visual progress while preserving the exact saved amount.

### Implementation for User Story 12

- [X] T048 [P] [US12] Implement goal completion percentage and reached-state derivation in `src/domain/finance/goal-progress.ts`.
- [X] T049 [P] [US12] Build goal progress cards displaying saved amount, target amount, target date, percentage, and capped progress with a clear reached label in `src/features/goals/GoalProgressCard.tsx`.
- [X] T050 [US12] Add accessible goal edit flow and goal progress highlights on the dashboard in `src/features/goals/GoalsPage.tsx` and `src/features/dashboard/GoalHighlights.tsx`.

**Checkpoint**: Goal progress is derived from the saved amount and target; amounts above the target remain accurate.

## Phase 15: User Story 13 - Export Transaction Data (Priority: P2)

**Goal**: Download all saved transactions as a safe, spreadsheet-compatible CSV.

**Independent Test**: Export multiple records containing commas, quotes, and line breaks; verify headers and record alignment, and verify empty-state and success feedback.

### Implementation for User Story 13

- [X] T051 [P] [US13] Implement stable CSV headers for description, amount, type, category, date, note, and recurring indicator; escape commas, quotes, and line breaks in `src/domain/finance/export-transactions-csv.ts`.
- [X] T052 [US13] Implement client-side downloadable file creation from all saved transactions, with no-data and operation-error handling in `src/features/transactions/ExportTransactionsButton.tsx`.
- [X] T053 [US13] Add export entry point and accessible success feedback to transaction history in `src/features/transactions/TransactionPage.tsx`.

**Checkpoint**: Export uses all saved transactions, not only visible filtered results, and reports only truthful outcomes.

## Phase 16: User Story 14 - Return to Persisted Data (Priority: P1)

**Goal**: Restore locally saved records and preferences after refresh without hiding storage failures.

**Independent Test**: Save transactions, budgets, goals, and preferences, refresh or reopen the same browser, and verify all are restored; simulate malformed data and failed writes and verify recoverable error messaging without silent replacement.

### Implementation for User Story 14

- [X] T054 [US14] Integrate initialization-time envelope hydration and version migration before protected application pages render in `src/data/store/finance-store.ts` and `src/app/providers.tsx`.
- [X] T055 [US14] Build recoverable loading, malformed-data, and persistence-failure feedback with an explicit user-confirmed reset action in `src/shared/components/PersistenceStatus.tsx` and `src/app/AppShell.tsx`.
- [X] T056 [US14] Verify transaction, budget, goal, and preference changes use the common persistence adapter and retain old in-memory values after write failure in `src/data/persistence/local-storage.ts` and `src/data/store/finance-store.ts`.

**Checkpoint**: Successfully saved data survives reload; invalid storage is preserved until explicit recovery and no failed operation reports success.

## Phase 17: User Story 15 - Change the Theme and Preferences (Priority: P2)

**Goal**: Configure persistent light/dark theme, display currency, and profile information.

**Independent Test**: Change theme, currency, and profile display, navigate and reload, and verify all views apply preferences consistently without changing stored transaction amounts.

### Implementation for User Story 15

- [X] T057 [P] [US15] Build theme-aware preference controls and profile form with validation for optional trimmed display name and optional valid email in `src/features/settings/SettingsForm.tsx` and `src/domain/schemas/preferences.ts`.
- [X] T058 [US15] Implement persisted EUR/USD/GBP display formatting and light/dark token application without converting stored EUR minor units in `src/features/settings/SettingsPage.tsx`, `src/shared/hooks/useTheme.ts`, and `src/shared/lib/format-currency.ts`.
- [X] T059 [US15] Add settings route, profile display, and preference persistence feedback in `src/features/settings/SettingsPage.tsx` and `src/app/router.tsx`.

**Checkpoint**: Preferences persist across reload, both themes remain intentionally legible, and changing currency does not mutate transaction records.

## Phase 18: User Story 16 - Use Finora on Mobile (Priority: P1)

**Goal**: Adapt navigation and all core financial workflows to phone and tablet screens and assistive technology.

**Independent Test**: At phone and tablet widths, complete dashboard, transaction create/search/filter, budget, and goal flows; use keyboard navigation to reach controls and dialogs without blocking overflow or focus traps.

### Implementation for User Story 16

- [X] T060 [P] [US16] Implement compact mobile navigation and adaptive tablet/desktop application shell with active-route indication in `src/app/AppShell.tsx` and `src/app/Navigation.tsx`.
- [X] T061 [P] [US16] Implement responsive transaction cards, expanded desktop table, and mobile-friendly transaction forms and filters in `src/features/transactions/TransactionList.tsx`, `src/features/transactions/TransactionForm.tsx`, and `src/features/transactions/TransactionFilters.tsx`.
- [X] T062 [P] [US16] Adapt dashboard charts, summary grids, budget cards, and goal cards for phone/tablet widths in `src/features/dashboard/DashboardPage.tsx`, `src/features/dashboard/IncomeExpenseChart.tsx`, `src/features/dashboard/CategorySpendingChart.tsx`, `src/features/budgets/BudgetProgressCard.tsx`, and `src/features/goals/GoalProgressCard.tsx`.
- [X] T063 [US16] Verify semantic labels, visible focus, keyboard operation, dialog focus return, non-color financial states, and readable contrast across core pages in `src/shared/components/ConfirmDialog.tsx`, `src/shared/components/FormField.tsx`, and `src/styles/globals.css`.

**Checkpoint**: Core flows remain available across phone, tablet, laptop, and desktop without clipped content or inaccessible actions.

## Phase 19: User Story 17 - Sign In Through the Demo Experience (Priority: P3)

**Goal**: Demonstrate validated sign-in/sign-up/logout presentation without implying real account security.

**Independent Test**: Submit invalid and valid demo forms, enter the application shell, and log out; verify explicit frontend-demo messaging and no credential persistence.

### Implementation for User Story 17

- [X] T064 [P] [US17] Build sign-in and sign-up forms with required-field and email validation, accessible errors, and visible frontend-demo/security disclaimer in `src/features/auth/AuthForm.tsx` and `src/features/auth/AuthPage.tsx`.
- [X] T065 [US17] Implement transient signed-out/signed-in-demo state, successful mock submission, logout, and route presentation without persisting passwords or claiming authorization in `src/features/auth/auth-store.ts` and `src/app/router.tsx`.
- [X] T066 [US17] Add demo authentication entry/exit actions and honest signed-in presentation to `src/features/auth/AuthPage.tsx` and `src/app/AppShell.tsx`.

**Checkpoint**: The mock flow is usable and clearly labeled; it does not provide or claim server-side authentication or data protection.

## Phase 20: Polish & Cross-Cutting Concerns

**Purpose**: Verify integrated behavior, performance, and readiness across all user stories.

- [X] T067 [P] Run the complete calculation, validation, filtering, CSV, persistence, and component suites and resolve regressions in `src/domain/finance/`, `src/domain/schemas/`, `src/data/persistence/`, and `src/features/`.
- [ ] T068 [P] Run keyboard/assistive-technology review and phone, tablet, laptop, desktop, light-theme, and dark-theme checks; resolve accessibility and responsive regressions in `src/app/`, `src/features/`, `src/shared/`, and `src/styles/globals.css`.
- [X] T069 Verify 10,000-record search/filter/dashboard responsiveness and optimize only measured hotspots in `src/domain/finance/selectors.ts`, `src/domain/finance/filter-transactions.ts`, and `src/features/transactions/TransactionList.tsx`.
- [ ] T070 Run production typecheck, lint, build, browser-level flows, and every scenario in `specs/001-personal-finance-dashboard/quickstart.md`; document actual script outcomes in `specs/001-personal-finance-dashboard/quickstart.md`.

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; establishes a compatible locked toolchain.
- **Foundational (Phase 2)**: Depends on Setup completion and blocks all user-story phases.
- **User Stories (Phases 3-19)**: Depend on the shared foundation. Their domain needs differ; see the story-specific dependencies below. Parallel work is safe only for tasks marked `[P]` and after each story's prerequisites are complete.
- **Polish (Phase 20)**: Depends on the stories selected for release being integrated.

### User Story Dependencies

- **US1 (P1)**: Can start after Phase 2; initially proves the dashboard's first-use state. Financial totals can be validated once income and expense records exist; recent activity is integrated after US2/US3.
- **US2 (P1)**: Can start after Phase 2; provides the income creation path.
- **US3 (P1)**: Can start after Phase 2; shares the transaction form/store foundation with US2; coordinate changes to those same files rather than implementing them concurrently.
- **US4 (P1)**: Depends on US2 and US3 transaction records and entry flow.
- **US5 (P1)**: Depends on US2 and US3 transaction records; its recalculation integrates with US1 and later US10.
- **US6 (P1)**: Depends on transaction records from US2/US3.
- **US7 (P1)**: Depends on transaction records and search view from US6.
- **US8 (P1)**: Depends on US2/US3 transaction data; can be integrated with US1 dashboard.
- **US9 (P2)**: Depends on foundational persistence and category catalog; does not require existing expenses to create a budget.
- **US10 (P2)**: Depends on US9 budgets and US3 expense records.
- **US11 (P2)**: Depends on foundational persistence; can be implemented independently from budgets and transactions.
- **US12 (P2)**: Depends on US11 goal creation.
- **US13 (P2)**: Depends on transaction records from US2/US3.
- **US14 (P1)**: Storage adapter is established in Phase 2; reload and recovery behavior integrates transactions, budgets, goals, and preferences as those stories are completed.
- **US15 (P2)**: Depends on Phase 2 preference persistence and theme tokens.
- **US16 (P1)**: Depends on the relevant routes and core interaction surfaces from US1-US12; responsive fixes can be parallelized by distinct feature files.
- **US17 (P3)**: Depends on Phase 2 routing and app shell; independent of financial domain records.

### Dependency Graph

```text
Phase 1 -> Phase 2
Phase 2 -> US1, US2, US3, US9, US11, US14, US15, US17
US2 + US3 -> US4, US5, US6, US8, US13
US6 -> US7
US9 + US3 -> US10
US11 -> US12
US1 + US2 + US3 + US8 + US9 + US10 + US11 + US12 -> US16
All selected stories -> Phase 20
```

### Parallel Opportunities

- In Phase 1, dependency compatibility and lint/test configuration work can proceed in parallel after application initialization.
- In Phase 2, T005 and T006 can proceed in parallel; T008 can proceed in parallel with schema/catalog work when shared exported types are agreed. Persistence and store tasks must wait for types and schemas.
- In US1, T014 and T015 target separate dashboard components and can proceed in parallel.
- In US6, search selector and transaction details (T029-T030) target distinct files and can proceed in parallel.
- In US7, filter selector and filter controls (T032-T033) target distinct files and can proceed in parallel.
- In US8, the monthly selector, comparison chart, and category/trend charts (T035-T037) target separate files and can proceed in parallel after the shared calculation interfaces are fixed.
- In US9/US10, budget form/schema and budget-period calculation/card work can proceed on separate files once domain types are stable.
- In US11/US12, goal form/schema and goal-progress selector/card work can proceed on separate files once goal types are stable.
- In US13, CSV serialization (T051) can proceed independently of transaction-page download wiring.
- In US16, shell, transaction responsive surfaces, and dashboard/budget/goal responsive surfaces (T060-T062) target distinct files.
- Between stories, US11 can proceed independently of transaction stories; US17 can proceed independently after foundational routing. Coordinate shared files listed in task paths to avoid conflicts.

Story-level parallel task sets (all other tasks in that story are sequential integration work):

| Story | Parallel set |
|---|---|
| US1 | T014 with T015 |
| US2 | T017 before T018; no safe intra-story parallel pair |
| US3 | T020 before T021; no safe intra-story parallel pair |
| US4 | T023 before T024; no safe intra-story parallel pair |
| US5 | T026 before T027; no safe intra-story parallel pair |
| US6 | T029 with T030 |
| US7 | T032 with T033 |
| US8 | T035, T036, and T037 after selector interfaces are agreed |
| US9 | T039 before T040; no safe intra-story parallel pair |
| US10 | T042 with T043 |
| US11 | T045 before T046; no safe intra-story parallel pair |
| US12 | T048 with T049 |
| US13 | T051 with T052 after export input shape is agreed |
| US14 | T054 before T055/T056; no safe intra-story parallel pair |
| US15 | T057 with T058 |
| US16 | T060, T061, and T062 target separate feature files |
| US17 | T064 before T065/T066; no safe intra-story parallel pair |

## Parallel Examples

### User Story 1

```text
T014 FinancialSummary.tsx
T015 DashboardEmptyState.tsx and RecentTransactions.tsx
```

### User Story 6

```text
T029 filter-transactions.ts
T030 TransactionDetails.tsx
```

### User Story 8

```text
T035 monthly-statistics.ts
T036 IncomeExpenseChart.tsx
T037 CategorySpendingChart.tsx and MonthlyTrendChart.tsx
```

### User Story 16

```text
T060 AppShell.tsx and Navigation.tsx
T061 TransactionList.tsx, TransactionForm.tsx, and TransactionFilters.tsx
T062 dashboard, budget, and goal responsive components
```

## Implementation Strategy

### MVP First (Financial Overview)

1. Complete Phase 1 setup and Phase 2 foundations.
2. Complete US2 and US3 transaction creation so representative data can be entered.
3. Complete US1 dashboard summaries and honest first-use state, then US8's
   income/expense, category, and monthly visualizations.
4. Validate empty and populated dashboard states with known income and expense
   data, then deliver the financial-overview MVP.

### Incremental Delivery

1. Add transaction editing, deletion, details, search, and combined filters (US4-US7).
2. Add budgets and progress (US9-US10), then goals and progress (US11-US12).
3. Add CSV export, persisted-data recovery, and preferences (US13-US15).
4. Complete responsive/mobile behavior (US16), then the demo authentication presentation (US17).
5. Run Phase 20 quality checks and the validation scenarios in `quickstart.md`.

### Parallel Team Strategy

Complete setup and shared foundations together. Afterward, keep transaction-form
changes coordinated across US2-US5; independently assign goal work (US11-US12)
and demo authentication (US17) after their shared prerequisites. Assign
dashboard analytics, CSV serialization, and responsive work to separate owners
only when their listed dependencies and files do not conflict.

## Notes

- `[P]` marks only tasks that can proceed in parallel without modifying the same files or depending on incomplete tasks.
- `[US#]` labels map directly to the numbered user stories in `spec.md`.
- Every task includes a concrete file path; story tasks include required field constraints where they govern forms or schemas.
- No backend, real authentication, banking service, exchange-rate conversion, or automatic recurring transaction creation is in scope.
- The independent test criteria are verification guidance; no standalone test tasks were added because TDD was not requested.
