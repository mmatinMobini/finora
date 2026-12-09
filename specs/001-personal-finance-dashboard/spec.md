# Feature Specification: Finora Personal Finance Dashboard

**Feature Branch**: `001-personal-finance-dashboard`

**Created**: 2026-10-19

**Status**: Draft

**Input**: User description: "Build a modern personal finance management web application called Finora for tracking income, expenses, savings, budgets, goals, and financial activity in one local-first dashboard, with transactions, visualizations, CSV export, persistent preferences, responsive layouts, and clearly labeled mock authentication."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Understand My Financial Overview (Priority: P1)

As a user, I want an at-a-glance view of my financial position so that I can quickly understand income, spending, savings, and current balance.

**Why this priority**: The dashboard is the primary entry point and delivers the core value of understanding finances.

**Independent Test**: Create a known set of income and expense transactions, open the dashboard, and verify that all summary amounts and visualizations match those transactions.

**Acceptance Scenarios**:

1. **Given** the user has income and expense transactions, **When** they open the dashboard, **Then** they see current balance, selected-period income, expenses, net savings, and savings rate with the most important values visually prominent.
2. **Given** the user has transaction history, **When** the dashboard loads, **Then** income-versus-expense, spending-by-category, and monthly trend visualizations represent the same underlying transactions as the displayed statistics.
3. **Given** budgets or goals exist, **When** the dashboard loads, **Then** it shows their current progress alongside recent transactions and monthly statistics.
4. **Given** the user has no data, **When** they open the dashboard, **Then** a useful first-time empty state explains how to begin without presenting misleading financial totals.

### User Story 2 - Add Income (Priority: P1)

As a user, I want to record income so that my financial overview reflects money received.

**Why this priority**: Income is one half of the transaction foundation on which balances, savings, and trends depend.

**Independent Test**: Add an income transaction with a valid amount, category, and date, then verify it appears in the transaction list and increases relevant income and balance totals.

**Acceptance Scenarios**:

1. **Given** the user opens the transaction form, **When** they provide a description, positive amount, income category, and valid date and save, **Then** the transaction is added and income-related summaries update.
2. **Given** the user submits an invalid income transaction, **When** required values are missing or the amount is not positive, **Then** the transaction is not saved and accessible field-level guidance identifies the problem.
3. **Given** an income category is selected, **When** the transaction is saved, **Then** the same category is used consistently in lists, filters, statistics, and visualizations.

### User Story 3 - Add an Expense (Priority: P1)

As a user, I want to record expenses so that my spending and remaining balance are accurate.

**Why this priority**: Expense tracking is essential for understanding spending and supporting budgets.

**Independent Test**: Add an expense, then verify it appears in the activity list, reduces balance and period net savings, and contributes to its category totals.

**Acceptance Scenarios**:

1. **Given** the user provides a description, positive amount, expense category, and valid date, **When** they save the transaction, **Then** the expense is recorded and expense-related summaries update.
2. **Given** the amount is zero, negative, missing, or invalid, **When** the user tries to save, **Then** the transaction is rejected and clear validation guidance is shown.
3. **Given** the user records an expense in a budgeted category, **When** the transaction date falls within that budget period, **Then** the budget's spending and progress update.

### User Story 4 - Edit a Transaction (Priority: P1)

As a user, I want to correct a transaction so that summaries and budgets reflect accurate information.

**Why this priority**: Users need to correct mistakes without creating duplicates or losing history.

**Independent Test**: Change a saved transaction's amount, type, category, or date and verify all affected totals and views update exactly once.

**Acceptance Scenarios**:

1. **Given** a saved transaction, **When** the user edits and saves valid changes, **Then** the updated values replace the previous values and affected statistics, category totals, and budgets recalculate.
2. **Given** the user submits invalid edits, **When** validation fails, **Then** the original saved transaction remains unchanged and the user is shown what to correct.
3. **Given** the user cancels editing, **When** they leave the form, **Then** no transaction values are changed.

### User Story 5 - Delete a Transaction (Priority: P1)

As a user, I want to remove an incorrect transaction after confirming so that my records remain accurate without accidental data loss.

**Why this priority**: Deletion is a core maintenance action and affects every financial calculation.

**Independent Test**: Delete a transaction through the confirmation flow and verify it is removed from relevant lists and calculations.

**Acceptance Scenarios**:

1. **Given** a transaction is selected for deletion, **When** the user chooses delete, **Then** the application requests confirmation and clearly identifies the destructive action.
2. **Given** the confirmation prompt is open, **When** the user cancels, **Then** the transaction remains unchanged.
3. **Given** the user confirms deletion, **When** deletion completes, **Then** the transaction is removed and affected balance, statistics, charts, and budgets update with success feedback.

### User Story 6 - Find and Review a Transaction (Priority: P1)

As a user, I want to search and inspect transaction details so that I can quickly locate and understand a particular record.

**Why this priority**: Search and details make transaction history useful as it grows.

**Independent Test**: Create several transactions, search for one by its description, and open its details.

**Acceptance Scenarios**:

1. **Given** multiple transactions exist, **When** the user enters a search term, **Then** matching transactions are shown and non-matching transactions are excluded.
2. **Given** the search finds no transaction, **When** results are displayed, **Then** a no-results state explains that the current search has no matches and provides a clear way to recover.
3. **Given** a transaction appears in results, **When** the user opens its details, **Then** the description, amount, type, category, date, note when present, and recurring indicator when present are displayed.

### User Story 7 - Filter Transactions (Priority: P1)

As a user, I want to combine transaction filters so that I can focus on a specific kind of activity or time period.

**Why this priority**: Filtering supports review and analysis without changing the underlying records.

**Independent Test**: Apply type, category, and date filters together and verify that only transactions matching every active filter remain.

**Acceptance Scenarios**:

1. **Given** the user is viewing transactions, **When** they apply any combination of income/expense type, category, and date filters, **Then** results match all selected conditions.
2. **Given** active filters have no matching results, **When** the result view is shown, **Then** it presents a useful empty state and identifies that filters can be cleared.
3. **Given** filters are active, **When** the user clears filters, **Then** all transactions matching the current search are shown again.

### User Story 8 - Understand Monthly Spending (Priority: P1)

As a user, I want to review monthly financial statistics and category spending so that I can recognize where my money goes and how it changes over time.

**Why this priority**: Actionable month-to-month context helps users make informed spending decisions.

**Independent Test**: Enter transactions across multiple months and compare the monthly totals, category breakdown, and previous-period comparison with the records.

**Acceptance Scenarios**:

1. **Given** transactions exist in multiple months, **When** the user selects a month, **Then** income, expenses, net savings, savings rate, and category spending reflect that month.
2. **Given** a previous comparison period exists, **When** monthly statistics are displayed, **Then** the comparison uses the immediately preceding equivalent period and makes its basis clear.
3. **Given** the selected month has no activity, **When** statistics are displayed, **Then** the user sees a meaningful empty state rather than a misleading chart.
4. **Given** charts are shown at narrow or wide viewport sizes in either theme, **When** the user views them, **Then** labels and financial meaning remain readable.

### User Story 9 - Create a Budget (Priority: P2)

As a user, I want to set a spending limit for a category and period so that I can plan my spending.

**Why this priority**: Budgets add planning value after transaction tracking establishes spending data.

**Independent Test**: Create a category budget with a positive limit and valid period, then verify it appears in the budget list.

**Acceptance Scenarios**:

1. **Given** the user creates a budget, **When** they select an expense category, enter a positive limit, and select a supported period, **Then** the budget is saved and its current spending is calculated for that category and period.
2. **Given** the budget has a missing category, non-positive limit, or invalid period, **When** the user saves it, **Then** it is rejected with accessible validation guidance.
3. **Given** no budgets exist, **When** the user opens the budget section, **Then** an empty state explains how to create one.

### User Story 10 - Track Budget Progress (Priority: P2)

As a user, I want to see how much of each budget is spent and remaining so that I can avoid exceeding my limits.

**Why this priority**: Progress and exceeded states make budgets actionable.

**Independent Test**: Add expenses below, at, and above a budget limit and verify spending, remaining amount, percentage, and status.

**Acceptance Scenarios**:

1. **Given** a budget and matching expenses exist in its period, **When** the user views the budget, **Then** current spending, remaining amount, percentage used, and a visual progress indicator are shown.
2. **Given** matching spending reaches or exceeds the limit, **When** progress is updated, **Then** the budget is clearly marked as reached or exceeded and the displayed remaining amount does not imply more funds are available.
3. **Given** a relevant transaction is edited or deleted, **When** budget progress recalculates, **Then** it reflects the current matching expenses.

### User Story 11 - Create a Financial Goal (Priority: P2)

As a user, I want to define a savings goal so that I can track progress toward a future financial target.

**Why this priority**: Goals provide a clear forward-looking use of the user's financial overview.

**Independent Test**: Create a goal with a name, positive target, current saved amount, and target date, then verify its progress is displayed.

**Acceptance Scenarios**:

1. **Given** the user enters a goal name, positive target amount, saved amount, and valid target date, **When** they save, **Then** the goal is stored and its progress percentage is calculated.
2. **Given** the saved amount is omitted, **When** the user saves a valid goal, **Then** it starts at zero saved; invalid amounts or dates are rejected with clear guidance.
3. **Given** no goals exist, **When** the user opens the goals section, **Then** an empty state explains how to start tracking a goal.

### User Story 12 - Track Goal Progress (Priority: P2)

As a user, I want to review progress against each goal so that I can see how close I am to reaching it.

**Why this priority**: Progress makes a goal useful after it has been created.

**Independent Test**: Update the saved amount on an existing goal and verify its progress and completion state.

**Acceptance Scenarios**:

1. **Given** a goal exists, **When** the user views it, **Then** the target, current saved amount, target date, and progress percentage are visible.
2. **Given** saved funds reach or exceed the target, **When** progress is shown, **Then** the goal is identified as reached and the visual indicator does not exceed its valid range.
3. **Given** a goal has an invalid update, **When** the user saves it, **Then** the previous goal remains unchanged and validation explains the issue.

### User Story 13 - Export Transaction Data (Priority: P2)

As a user, I want to export transaction history as CSV so that I can review or use my records in common spreadsheet applications.

**Why this priority**: Export gives users portable access to their locally maintained financial records.

**Independent Test**: Export a known set of transactions and verify that the resulting file has a header and correctly aligned values for every exported record.

**Acceptance Scenarios**:

1. **Given** transactions exist, **When** the user requests an export, **Then** a CSV is produced with description, amount, type, category, date, note, and recurring indicator fields.
2. **Given** transaction values contain commas, quotation marks, or line breaks, **When** the CSV is exported, **Then** those values remain correctly associated with their fields when opened by common spreadsheet applications.
3. **Given** there are no transactions, **When** the user requests an export, **Then** the application explains that there is no data to export and does not imply that a populated file was created.
4. **Given** an export is created, **When** the operation succeeds, **Then** the user receives clear success feedback.

### User Story 14 - Return to Persisted Data (Priority: P1)

As a user, I want my records and preferences to remain available after closing or refreshing the application so that I do not have to re-enter them.

**Why this priority**: Persistence is necessary for a trustworthy personal finance product.

**Independent Test**: Create transactions, budgets, goals, and preferences, reload or reopen the application, and verify that the saved information remains available.

**Acceptance Scenarios**:

1. **Given** the user has saved financial data, **When** they refresh or reopen the application on the same device and browser, **Then** their transactions, budgets, goals, and relevant preferences are restored.
2. **Given** a save cannot be completed, **When** the failure occurs, **Then** the user is informed and the application does not report false success.
3. **Given** a first-time user has no saved data, **When** the application opens, **Then** it starts in a useful empty state without fabricating records.

### User Story 15 - Change the Theme and Preferences (Priority: P2)

As a user, I want to set my theme, currency, and display information so that the application is comfortable and relevant to me.

**Why this priority**: Personal preferences improve everyday usability and financial readability.

**Independent Test**: Change the theme and display currency, navigate away or reload, and verify that the preference is applied consistently and persists.

**Acceptance Scenarios**:

1. **Given** the user changes between light and dark themes, **When** the preference is applied, **Then** surfaces, text, charts, borders, and states remain intentionally legible in the chosen theme.
2. **Given** the user selects a supported display currency, **When** financial values are shown, **Then** the selected currency is used consistently without changing the underlying transaction amounts.
3. **Given** a preference is changed, **When** the user returns later, **Then** the preference remains selected.

### User Story 16 - Use Finora on Mobile (Priority: P1)

As a mobile user, I want to navigate and complete common financial tasks on a small screen so that I can manage money away from a desktop.

**Why this priority**: Mobile usability is required for a coherent product across the user's devices.

**Independent Test**: Complete dashboard review, transaction creation, filtering, budget review, and goal review at phone and tablet viewport sizes.

**Acceptance Scenarios**:

1. **Given** the application is viewed on a mobile phone, **When** the user navigates between major sections, **Then** navigation remains understandable and does not obscure the page content.
2. **Given** forms, filters, tables, cards, or charts are viewed on a narrow screen, **When** the user interacts with them, **Then** controls remain reachable, content remains readable, and horizontal overflow does not prevent core tasks.
3. **Given** the user navigates using a keyboard or assistive technology, **When** they reach core actions and dialogs, **Then** controls have meaningful names, visible focus, and a logical interaction order.

### User Story 17 - Sign In Through the Demo Experience (Priority: P3)

As a portfolio reviewer, I want to see a basic sign-in and sign-up experience so that I can evaluate the product flow without mistaking it for a real security service.

**Why this priority**: The mock experience demonstrates interface completeness but is not part of real financial security.

**Independent Test**: Open sign-in and sign-up screens, submit valid and invalid form values, and verify clear outcomes and honest mock-service messaging.

**Acceptance Scenarios**:

1. **Given** a user opens the sign-in or sign-up screen, **When** required values are missing or malformed, **Then** accessible validation identifies the fields to correct.
2. **Given** the user submits acceptable demo form values, **When** the mock flow succeeds, **Then** the application displays a clear frontend-only demo state and provides a logout action.
3. **Given** the user is viewing the signed-in demo layout, **When** they log out, **Then** the application returns to the authentication entry point and does not claim that server-side authentication protected data.

### Edge Cases

- Transactions with future dates are allowed but are excluded from completed-period totals until their date falls within the selected period.
- Income and expense amounts must be positive; transaction type determines whether the amount adds to or subtracts from balance.
- Transactions on period boundaries are included in the period containing their calendar date.
- Net savings may be negative when expenses exceed income; savings rate is unavailable when period income is zero.
- Category summaries and budgets include only expense transactions in the matching category; income categories never count as budget spending.
- Budgets may be exceeded; remaining amount may be negative, and the exceeded state must be clear.
- A goal's saved amount may exceed its target; the amount remains accurate while its progress indicator is capped at completion.
- Search and multiple filters combine without changing saved records; clearing filters does not clear the search unless the user explicitly clears it.
- Empty searches, filters, months, budgets, goals, and exports must have honest empty states and never fabricate values.
- Long descriptions, optional notes, recurring indicators, and special CSV characters must remain usable and safely represented.
- Theme, currency, and profile display preferences must remain available after reload; changing display currency must not convert or mutate stored transaction amounts.
- Local persistence may be unavailable or fail; the user must be told when data cannot be saved, with no false success state.
- The demo authentication flow may be unavailable or invalid, but must not imply remote identity verification or protection.
- Every core flow must remain usable at narrow viewport sizes and with keyboard navigation, assistive technology, and either theme.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The application MUST provide a dashboard that summarizes current balance, selected-period income, expenses, net savings, and savings rate from saved transactions.
- **FR-002**: The application MUST define current balance as the sum of all income transaction amounts minus all expense transaction amounts, starting from zero.
- **FR-003**: The application MUST define period net savings as period income minus period expenses and savings rate as net savings divided by period income when period income is non-zero; it MUST identify the rate as unavailable when period income is zero.
- **FR-004**: The application MUST allow users to create, view, edit, and delete transactions with description, positive amount, income/expense type, matching category, and valid date; note and recurring indicator MUST be optional.
- **FR-005**: The application MUST validate transaction values before saving and preserve the prior saved transaction if an edit is invalid or cancelled.
- **FR-006**: The application MUST require explicit confirmation before deleting a transaction and MUST communicate success or failure.
- **FR-007**: The application MUST support the stated income categories: Salary, Freelance, Business, Investment, Gift, and Other.
- **FR-008**: The application MUST support the stated expense categories: Food, Shopping, Transportation, Entertainment, Bills, Health, Education, Subscriptions, Housing, and Other.
- **FR-009**: The application MUST apply category definitions consistently in transaction entry, display, search/filtering, statistics, charts, and budgets.
- **FR-010**: The application MUST allow users to search transactions and filter by type, category, and date, combine these criteria, clear filters, and distinguish no-match results from an empty transaction history.
- **FR-011**: The application MUST display transaction details, including all required and optional fields that are present.
- **FR-012**: The dashboard MUST show recent transactions, monthly financial statistics, spending by category, income versus expenses, and monthly income/expense trends based on the same transaction data as summary totals.
- **FR-013**: The application MUST provide clear empty states for users without transactions, for months without activity, and for searches or filters without matches.
- **FR-014**: The application MUST allow users to create category budgets with a positive spending limit and a defined period, and MUST show current spending, remaining amount, percentage used, progress, and reached or exceeded status.
- **FR-015**: Budget spending MUST include only expense transactions in the selected category and budget period, and MUST update after relevant transaction creation, editing, or deletion.
- **FR-016**: The application MUST allow users to create and update financial goals with a name, positive target amount, current saved amount, and valid target date.
- **FR-017**: The application MUST display goal progress and completion state, keeping the saved amount accurate when it exceeds the target.
- **FR-018**: The application MUST provide useful empty states for users without budgets or goals.
- **FR-019**: The application MUST export saved transaction data as a properly structured CSV containing description, amount, type, category, date, note, and recurring indicator fields.
- **FR-020**: CSV exports MUST correctly represent commas, quotation marks, and line breaks in values, and the application MUST provide honest success or no-data feedback.
- **FR-021**: Transactions, budgets, goals, and relevant preferences MUST persist between browser sessions on the same device and browser.
- **FR-022**: The application MUST inform users when local data cannot be saved and MUST NOT report success when persistence fails.
- **FR-023**: The application MUST support light and dark themes, persist the user's theme preference, and keep charts and interface states legible in each theme.
- **FR-024**: The application MUST support a configurable display currency, use EUR by default, and MUST NOT alter stored transaction amounts when the display currency preference changes.
- **FR-025**: The application MUST provide settings for theme, currency, and profile/display information.
- **FR-026**: The application MUST provide frontend-only sign-in, sign-up, and logout flows with basic validation and clear authentication-related success and error states.
- **FR-027**: The authentication experience MUST clearly identify itself as a mock/demo and MUST NOT claim to provide real server-side authentication, identity verification, or account security.
- **FR-028**: The application MUST provide clear navigation for Dashboard, Transactions, Budgets, Goals, and Settings, and indicate the current section.
- **FR-029**: All core pages and workflows MUST adapt to mobile phones, tablets, laptops, and desktop screens, including navigation, transaction lists, forms, filters, charts, and dashboard sections.
- **FR-030**: Core functionality MUST be available through keyboard navigation and semantic, labeled controls with visible focus, readable contrast, and accessible forms and dialogs.
- **FR-031**: Financial meaning MUST not rely on color alone; positive and negative states MUST have distinguishable text, labels, or symbols.
- **FR-032**: The application MUST present appropriate normal, empty, validation/error, and success states for major features and loading states when an operation requires waiting.
- **FR-033**: The application MUST use clear financial formatting and consistent period boundaries so totals, charts, category summaries, budgets, and transaction lists do not contradict each other.
- **FR-034**: The application MUST provide a usable experience for large transaction histories, including search and combined filters, without requiring users to manually scan the entire history.

### Key Entities *(include if data involved)*

- **Transaction**: A dated income or expense record with description, positive amount, transaction type, category, and optional note and recurring indicator. It contributes to balance and period statistics according to its type and date.
- **Category**: A classification belonging to income or expense activity, used consistently for transaction entry, filtering, reporting, and budgets.
- **Budget**: A spending limit for one expense category and a defined time period, with calculated spending, remaining amount, utilization, and status.
- **Financial Goal**: A named savings target with target amount, current saved amount, target date, and calculated progress and completion status.
- **User Preference**: Locally retained display settings such as theme, currency, and profile information.
- **Demo Authentication State**: A frontend-only sign-in or sign-up presentation state that does not represent verified identity or real account security.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In a usability check, at least 90% of first-time participants can identify their current balance, selected-period income, and expenses from the dashboard within 30 seconds when sample data is present.
- **SC-002**: Users can add a valid transaction and see its effect in the transaction list and dashboard totals within 60 seconds, with all affected totals matching the defined calculation rules.
- **SC-003**: Users can locate a known transaction from a set of at least 500 records using search and combined filters within 30 seconds.
- **SC-004**: For a representative set of transactions spanning at least three months and five categories, every displayed period total, category total, and budget amount matches independently calculated expected values.
- **SC-005**: Users can create a category budget and identify whether it is under or over limit within two minutes.
- **SC-006**: Users can create a financial goal and identify its saved amount, target, and progress within two minutes.
- **SC-007**: After a successful export, 100% of the exported transaction records have the specified fields and remain correctly associated when values contain common CSV-special characters.
- **SC-008**: After a refresh or browser reopen on the same device and browser, 100% of successfully saved transactions, budgets, goals, and selected preferences remain available.
- **SC-009**: Users can complete the dashboard review, transaction creation, search/filter, budget review, and goal review flows at mobile, tablet, and desktop viewport sizes without content clipping that blocks the task.
- **SC-010**: All core workflows can be completed using keyboard navigation, and validation and confirmation feedback is available to assistive technology users.
- **SC-011**: At least 90% of usability-check participants correctly understand that the authentication screens are a frontend demo and do not provide real account security.
- **SC-012**: Users can switch themes and identify all primary financial values, chart labels, and interaction states in either theme without loss of readable contrast.

## Assumptions

- Finora's initial release serves one local user profile per browser environment; multi-user sharing and cross-device synchronization are out of scope.
- The initial balance is zero. No opening balance or transfer feature is included in this scope.
- Transaction amounts are positive values; income or expense type determines their effect on balance.
- The current balance is lifetime income minus lifetime expenses. Dashboard flow statistics and savings rate apply to the selected calendar month, with the current month selected by default.
- Net savings may be negative. Savings rate is unavailable when income for the selected period is zero.
- The initial category set is fixed to the supplied income and expense categories; custom categories are not required.
- Budgets support weekly, monthly, and yearly periods, with the current calendar period used to calculate progress.
- A goal's current saved amount is explicitly maintained as goal data and is not inferred from transactions; this avoids implying automatic allocation of spending or income to goals.
- Recurring status is descriptive metadata only; the application does not automatically create future transactions.
- EUR is the default display currency. Currency changes affect display formatting only; automatic exchange-rate conversion is out of scope.
- Local persistence is scoped to the same device and browser. Users are responsible for any manual backup or export; remote backup is not included.
- Authentication is a demonstration flow and does not protect locally stored financial data through a real identity or security service.
- The application uses the user's local calendar dates for transaction and budget periods.
- CSV export includes all saved transactions and is not restricted to the currently visible search or filtered results.
