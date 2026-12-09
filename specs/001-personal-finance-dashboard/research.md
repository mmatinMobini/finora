# Finora Technical Research

## Project Baseline

**Decision**: Scaffold a single Vite + React + TypeScript application, then
resolve mutually compatible stable package releases and commit the generated
lockfile. Use React 19 with matching React DOM, Tailwind CSS v4, and Zod 4 as
the intended major-version baseline, subject to a compatibility check during
initial dependency resolution.

**Rationale**: The repository currently has no application manifest or source
tree to preserve. The requested stack is explicit, and selecting exact
dependency versions during implementation allows compatibility to be verified
against the actual installed Node.js and package-manager environment. Official
guidance supports these major versions, but did not establish a tested
compatibility matrix or verify every latest stable patch and peer range for
this complete stack. Exact versions must therefore be resolved together and
validated with the build and test suite.

**Alternatives considered**: Introducing a backend or a second application
would add infrastructure outside the local-first scope.

**References**: [Vite Guide](https://vite.dev/guide/),
[React Learn](https://react.dev/learn),
[TypeScript strict option](https://www.typescriptlang.org/tsconfig/#strict)

## UI Foundation and Theme

**Decision**: Use Tailwind CSS v4 with shadcn/ui's Vite setup as the only
component-system foundation. Define semantic theme tokens as CSS variables
and use them in Tailwind utilities and generated UI primitives. Use Lucide
React icons. Check shadcn component recipes against the selected Tailwind and
React releases.

**Rationale**: This matches the requested composable, accessible design
foundation and supports intentionally distinct light and dark palettes without
adding another full UI library. shadcn/ui components can be adapted to the
product's semantic tokens.

**Alternatives considered**: MUI, Ant Design, Chakra, Bootstrap, and a second
chart or component library are excluded by the design constraints.

**References**: [Tailwind CSS Vite installation](https://tailwindcss.com/docs/installation/using-vite),
[shadcn/ui Vite installation](https://ui.shadcn.com/docs/installation/vite),
[Lucide React](https://lucide.dev/guide/react)

## Routing and Global State

**Decision**: Use React Router's declarative API for client-side routes and a
small Zustand domain store for shared financial state. Keep transient form
drafts, filters, dialog state, notifications, and demo authentication
ephemeral. Add derived selectors for financial summaries instead of storing
calculated values.

**Rationale**: The application spans six routes and shares persisted financial
records and derived budget/chart state across them. Selector-based
subscriptions keep unrelated views from rerendering with every ledger change
without introducing server-state infrastructure. The domain store remains
separate from the LocalStorage adapter.

**Alternatives considered**: React Context with a reducer would avoid a
dependency but makes fine-grained subscriptions more cumbersome as multiple
sections consume the same state. For a smaller application that approach
would be preferable; the number of shared routes and derived views justifies
Zustand here. A server-state library is unnecessary without a remote service.

**References**: [React Router declarative installation](https://reactrouter.com/start/declarative/installation),
[Zustand introduction](https://zustand.docs.pmnd.rs/getting-started/introduction)

## Forms, Validation, and Date Handling

**Decision**: Use React Hook Form with Zod 4 schemas for typed form handling and
shared domain validation. Use date-fns for calendar-period boundaries and
formatting while representing financial dates as date-only values.

**Rationale**: Shared schemas allow forms and persisted records to apply the
same validation rules. Date-only values and centralized local-calendar
boundaries prevent accidental shifts from timestamp/time-zone conversion.

**Alternatives considered**: Duplicating validation in each component would
risk inconsistent financial records. A heavyweight date/time framework is not
needed for the specified calendar periods.

**References**: [React Hook Form](https://react-hook-form.com/get-started),
[Zod](https://zod.dev/),
[date-fns documentation](https://date-fns.org/docs/Getting-Started)

## Financial Data and Local Persistence

**Decision**: Store monetary values as integer minor units in the initial
fixed EUR base currency. Use pure calculation helpers for balance, period
totals, savings, category summaries, budget usage, and goal progress. Access
LocalStorage only through a versioned adapter that validates data, reports
parse/write errors, and does not silently replace malformed records.

**Rationale**: Integer arithmetic avoids binary floating-point decimal
artifacts. One persistence boundary makes local-first behavior auditable and
keeps storage concerns out of presentation components. Display-currency
preference is not exchange-rate conversion and must be explained as such.

**Alternatives considered**: Floating-point currency values can introduce
rounding errors. Direct LocalStorage reads in components make error handling
and data validation inconsistent.

**References**: [MDN Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API),
[MDN `Storage`](https://developer.mozilla.org/en-US/docs/Web/API/Storage)

## Charts

**Decision**: Use Recharts for all dashboard visualizations and provide a
textual summary or equivalent accessible data for each visualization. Feed
charts from the same finance selectors as dashboard totals.

**Rationale**: One charting library avoids inconsistent interaction, visual
style, and theme behavior; shared selectors protect financial consistency.

**Alternatives considered**: Multiple charting libraries or custom SVG charts
would increase maintenance cost without a product requirement.

**References**: [Recharts guide](https://recharts.github.io/en-US/guide/)

**Compatibility note**: The official Recharts guide contains examples for
multiple release eras, including legacy React 18 examples. Use its installed
package API and confirm its peer dependency range against the selected React
release rather than copying legacy snippets.

## Testing and Quality Gates

**Decision**: Use Vitest for fast unit/component tests, React Testing Library
for user-oriented component behavior, and Playwright for browser-level
critical flows. Run strict TypeScript checking and a production Vite build.

**Rationale**: The layers cover pure financial calculations, accessible
interactions, persistence across reloads, and responsive end-to-end user
journeys without requiring a backend.

**Alternatives considered**: Browser-only testing would make arithmetic and
filter edge cases slow to isolate. Unit-only tests would not verify routing,
reload persistence, or end-to-end user outcomes.

**References**: [Vitest Guide](https://vitest.dev/guide/),
[React Testing Library](https://testing-library.com/docs/react-testing-library/intro/),
[Playwright documentation](https://playwright.dev/docs/intro)

## Clarifications

No unresolved technical-context clarifications remain. Exact latest patch
versions and complete peer-dependency compatibility were not verified by the
documentation review; resolve versions as a compatible set, lock them, and
verify installation, typecheck, tests, and production build before beginning
feature implementation.
