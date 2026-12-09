<!--
Sync Impact Report
Version change: 1.0.0 -> 1.1.0
Modified principles:
- Product Quality & Trust -> I. Product Quality
- User-Centered Financial Clarity -> II. User-Centered Experience
- Data Integrity & Predictable Money Logic -> III. Financial Data Integrity
- Privacy-First Local Ownership -> IV. Privacy-First Local Data
- Accessibility, Responsive Design, and Inclusive Quality -> V. Accessibility
- Existing cross-cutting standards have been split into explicit principles VI-XVII.
Added sections: none; Product Standards and Development Workflow retained and expanded
Removed sections: none
Follow-up TODOs: none
-->

# Finora Constitution

## Core Principles

### I. Product Quality
Finora MUST be a polished, trustworthy, production-oriented personal finance product, not a
tutorial or disposable prototype. Each screen and interaction MUST support user confidence and
feel calm, clear, and complete.

### II. User-Centered Experience
Every feature MUST have a clear purpose in helping users understand, track, or manage personal
finances. Finora MUST avoid unnecessary features, visual noise, excessive animation, and
complicated interactions that do not improve a user's financial decisions or task completion.

### III. Financial Data Integrity
Money calculations MUST be predictable, deterministic, and consistent across income, expenses,
savings, balances, budgets, and goals. The application MUST use explicit transaction types and
reliable calculation rules; amounts, dates, categories, and financial states MUST be validated
before they affect financial summaries.

### IV. Privacy-First Local Data
The initial product MUST be local-first: users' financial data MUST remain on their device.
Features MUST NOT require a real external financial service or banking connection. A backend or
remote data flow may be introduced only through an explicitly approved future product decision.

### V. Accessibility
All important functionality MUST be operable with a keyboard and presented with readable contrast,
clear labels, meaningful focus states, semantic HTML, and accessible forms and dialogs. Accessibility
MUST be considered as part of each feature, not deferred to a final visual pass.

### VI. Responsive Design
Finora MUST provide a coherent, usable experience on mobile phones, tablets, laptops, and large
desktop screens. Layouts, navigation, tables, cards, filters, and forms MUST adapt to the available
screen size rather than merely shrinking a desktop layout.

### VII. Consistent Design Language
The interface MUST use a calm, natural, premium visual language with generous whitespace, subtle
borders, restrained shadows, soft surfaces, clear hierarchy, deep charcoal text, muted neutral
backgrounds, one restrained accent color, and tabular formatting for financial values. Color MUST
primarily communicate financial meaning or interaction state, not serve as decoration.

### VIII. Intentional Light and Dark Themes
Light and dark themes MUST each have intentionally designed surfaces, borders, text, charts, and
interaction states. Dark mode MUST NOT be implemented as a simple color inversion.

### IX. Type Safety and Maintainability
Application code MUST use strong types for domain data and feature boundaries. Implementations
MUST avoid unnecessary untyped escape hatches, duplicated business logic, giant components, and
unclear data transformations. Components and modules MUST have focused responsibilities.

### X. Component Reuse
Common interface patterns MUST be implemented as reusable components when doing so preserves
consistent behavior and reduces duplication. Shared components MUST remain understandable and
appropriate to their use cases rather than hiding unrelated product logic.

### XI. Clear State Handling
Each major feature MUST define its normal, empty, validation or error, and success states, plus
loading states where work is asynchronous. Destructive actions MUST require confirmation, and
success or failure MUST be communicated clearly to the user.

### XII. Performance
Finora MUST remain responsive as transaction lists and financial datasets grow. Implementations
MUST avoid unnecessary rendering, inefficient repeated calculations, and excessive dependencies;
performance work MUST preserve correct and understandable financial behavior.

### XIII. Portfolio-Quality Engineering
The product MUST demonstrate sound frontend engineering through maintainable state management,
reusable components, validated forms, filtering, data visualization, local persistence, responsive
design, accessibility, and clear architecture. These capabilities MUST support coherent user
workflows rather than exist as disconnected demonstrations.

### XIV. Progressive Complexity
Development MUST start with essential finance-management workflows and introduce complexity
gradually. Budgets, goals, CSV export, and other advanced features MUST build on the core
transaction system and its validated financial rules.

### XV. Honest Authentication
Authentication interfaces MAY be presented as a frontend or mock experience, but MUST NOT imply
real account security, identity verification, or backend authentication when those services do not
exist.

### XVI. No Unnecessary Backend
The initial product MUST remain frontend-focused and local-first. A backend, database server,
payment provider, banking API, or real authentication service MUST NOT be introduced unless
explicitly required by a future product decision.

### XVII. Engineering Discipline
Specifications, architecture, data models, interface behavior, and implementation MUST remain
consistent throughout development. Decisions MUST favor solutions that are simple to understand,
test, and extend, and MUST preserve financial integrity and user trust.

## Product Standards
The visual system MUST apply its design language consistently across screens and financial data
visualizations. Financial values MUST use consistent, legible numerical formatting, and positive
and negative financial states MUST be distinguishable without relying on color alone.

Every feature MUST present relevant loading, empty, validation, error, and success states. Forms
MUST communicate constraints and validation errors in an accessible way. Destructive actions MUST
clearly explain their impact before confirmation.

Local persistence MUST be used for the initial product's financial data. Data transformations,
filtering, summaries, and charts MUST derive from the same validated transaction model so that
figures do not contradict one another.

## Development Workflow
Specifications, plans, tasks, and implementation decisions MUST be checked against this
constitution. New work MUST identify its user value, data behavior, validation rules, relevant
interface states, and accessibility and responsive-design implications.

Implementation MUST use focused components, strong types, shared business rules, and appropriate
validation. New advanced features MUST reuse the core transaction model rather than introducing
conflicting sources of financial truth. Changes MUST be tested against the behavior they affect.

Features that introduce remote data handling, backend infrastructure, external financial services,
or real authentication MUST be treated as explicit scope changes and approved before
implementation. Mock authentication MUST be labeled and described honestly.

## Governance
This constitution governs Finora's product intent and engineering constraints. Specifications,
plans, tasks, and implementation decisions MUST comply with it; unresolved conflicts MUST be
resolved before affected work is accepted.

Amendments MUST document their rationale and impact, update the version and last-amended date, and
be reviewed for consistency with user value, financial integrity, privacy, accessibility, and
maintainability. The original ratification date MUST be preserved.

Versioning follows semantic rules: MAJOR for backward-incompatible governance changes or principle
redefinitions, MINOR for new principles or materially expanded guidance, and PATCH for clarifications
or non-semantic refinements. Ratification and amendment dates MUST use ISO format (YYYY-MM-DD).

Compliance MUST be reviewed when specifications and implementation plans are prepared and when
changes are reviewed. Reviews MUST verify that financial calculations remain consistent, user data
handling respects local-first privacy, and relevant accessibility, responsive, state, and
performance requirements are addressed.

**Version**: 1.1.0 | **Ratified**: 2026-10-16 | **Last Amended**: 2026-10-19
