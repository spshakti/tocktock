# ticktock

A timesheet management dashboard built as part of the TenTwenty Frontend Exam 2025.

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| React | 18 | UI framework |
| TypeScript | 5 | Type safety |
| Vite | 6 | Build tool & dev server |
| Tailwind CSS | 4 | Utility-first styling |
| MUI (Material UI) | 5 | UI component library |
| Axios + axios-mock-adapter | — | HTTP client & mock API |
| React Router DOM | 6 | Client-side routing |
| clsx | — | Conditional class merging |
| Vitest | 3 | Test runner |
| @testing-library/react | 16 | Component testing utilities |

---

## Project Structure

```
src/
├── index.tsx                        # App entry point (initialises mock API first)
├── vite-env.d.ts                    # Vite + TypeScript ambient declarations
├── test-setup.ts                    # Vitest setup — imports @testing-library/jest-dom
├── types/
│   └── index.ts                     # Shared TypeScript interfaces & types
├── App/
│   ├── index.tsx                    # Router + protected/public route layouts
│   └── MaterialUiProvider.tsx       # MUI theme (Inter font, colour palette)
├── contexts/
│   └── AuthContext.tsx              # Auth state, login/logout, localStorage persistence
├── atoms/
│   └── Button/
│       ├── Button.tsx               # Reusable Button atom with Tailwind variant map
│       └── index.ts                 # Re-export
├── components/
│   ├── Header/
│   │   └── Header.tsx               # Sticky top bar with brand + user avatar menu
│   └── AddEntryModal/
│       └── AddEntryModal.tsx        # Controlled dialog form for new time entries
├── views/
│   ├── routes.ts                    # Route constant definitions
│   ├── login/
│   │   ├── LoginView.tsx            # Orchestrator — owns isLoading + error state
│   │   ├── LoginView.test.tsx
│   │   └── components/
│   │       ├── LoginBrandingPanel.tsx       # Left gradient brand panel (static)
│   │       ├── LoginBrandingPanel.test.tsx
│   │       ├── LoginForm.tsx                # Email/password form component
│   │       └── LoginForm.test.tsx
│   ├── timesheets/
│   │   ├── TimesheetsView.tsx       # Orchestrator — filtering, pagination state
│   │   ├── TimesheetsView.test.tsx
│   │   ├── utils/
│   │   │   ├── timesheetUtils.ts    # Pure helpers: getDerivedStatus, enrichTimesheets, formatters
│   │   │   └── timesheetUtils.test.ts
│   │   └── components/
│   │       ├── DateRangeFilter.tsx         # Date range button + popover
│   │       ├── DateRangeFilter.test.tsx
│   │       ├── StatusFilter.tsx            # Status dropdown filter
│   │       ├── StatusFilter.test.tsx
│   │       ├── TimesheetsTable.tsx         # Table with header + body
│   │       ├── TimesheetsTable.test.tsx
│   │       ├── TimesheetRow.tsx            # Single table row (week, date, chip, action)
│   │       ├── TimesheetRow.test.tsx
│   │       ├── TablePagination.tsx         # Pagination footer (per-page + page nav)
│   │       ├── TablePagination.test.tsx
│   │       └── SortArrow.tsx               # Small sort arrow SVG
│   └── weeklyTimesheet/
│       ├── WeeklyTimesheetView.tsx  # Orchestrator — entry CRUD state
│       ├── WeeklyTimesheetView.test.tsx
│       ├── utils/
│       │   ├── weeklyTimesheetUtils.ts  # Helpers: groupByDate, sortDates, formatWeekRange
│       │   └── weeklyTimesheetUtils.test.ts
│       └── components/
│           ├── WeekProgressBar.tsx         # Hours / target progress bar
│           ├── WeekProgressBar.test.tsx
│           ├── TimesheetEntryItem.tsx      # Single entry row with three-dot menu
│           ├── TimesheetEntryItem.test.tsx
│           ├── DateEntriesGroup.tsx        # Date heading + entries for that date
│           ├── DateEntriesGroup.test.tsx
│           ├── EmptyEntriesState.tsx       # Empty state with add CTA
│           └── EmptyEntriesState.test.tsx
├── services/
│   └── api/
│       ├── client.ts              # Axios instance with auth interceptor
│       ├── mockData.ts            # Static seed data (users, timesheets, entries)
│       ├── mock.ts                # axios-mock-adapter — all endpoint handlers
│       ├── auth.ts                # login / logout API functions
│       └── timesheets.ts          # CRUD API functions for timesheets & entries
└── assets/
    └── styles/
        └── global.css             # Tailwind @import + @theme tokens + base resets
```

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Install & run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens http://localhost:3000)
npm start
```

### Build for production

```bash
npm run build
```

### Scripts

```bash
npm start              # Start dev server on port 3000
npm run build          # TypeScript check + Vite production build
npm run preview        # Preview the production build locally
npm run lint           # Run ESLint across src/
npm run lint:fix       # Auto-fix lint issues
npm run format         # Format code with Prettier
npm test               # Run tests in watch mode
npm run test:run       # Run tests once (CI mode)
npm run test:coverage  # Run tests with v8 coverage report
```

---

## Demo Credentials

```
Email:    alex@example.com
Password: password123
```

---

## Features

### Login
- Split-screen layout — blue gradient brand panel + white form panel
- Email, password, remember me checkbox
- Protected routes: unauthenticated users are redirected to `/login`

### Timesheets List (`/timesheets`)
- Paginated table of all weekly timesheets
- Derived **Status** chips — Completed (≥40 hrs) / Incomplete (1–39 hrs) / Missing (0 hrs)
- **Date Range** filter — popover with From/To date pickers
- **Status** filter — dropdown with All / Completed / Incomplete / Missing options
- Configurable page size (5 / 10 / 25 per page) with full pagination

### Weekly Timesheet Detail (`/timesheets/:id`)
- Entries grouped by date with date-section headers
- Hours per entry with project colour chip
- Three-dot context menu — Edit and Delete per entry
- **Add New Task** button per date group + global add for empty state
- Week progress bar showing hours logged vs. 40-hour target

### Add Entry Modal
- Project dropdown (loaded from mock API)
- Task name, Date of Work, Hours, Note fields
- Client-side validation with inline error messages
- Add or Edit mode — pre-fills form when editing

---

## Status Derivation

Timesheet status is derived from `totalHours` (not the raw API status field):

| Total Hours | Derived Status |
|---|---|
| ≥ 40 | **Completed** |
| 1 – 39 | **Incomplete** |
| 0 | **Missing** |

---

## Mock API

All API calls are intercepted by `axios-mock-adapter` — no real server is needed.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/login` | Authenticate user |
| `POST` | `/api/auth/logout` | Sign out |
| `GET` | `/api/projects` | List all project names |
| `GET` | `/api/timesheets` | List all timesheets |
| `GET` | `/api/timesheets/:id` | Get a single timesheet |
| `GET` | `/api/timesheets/:id/entries` | List entries for a timesheet |
| `POST` | `/api/timesheets/:id/entries` | Create a new entry |
| `PUT` | `/api/timesheets/:id/entries/:entryId` | Update an entry |
| `DELETE` | `/api/timesheets/:id/entries/:entryId` | Delete an entry |

Mock data is defined in [`src/services/api/mockData.ts`](src/services/api/mockData.ts) and is initialised once at app startup.

---

## Testing

The project uses **Vitest 3** with **@testing-library/react** and **jsdom**. Test files are co-located next to the components they cover.

```bash
npm test               # Watch mode
npm run test:run       # Single run (CI)
npm run test:coverage  # With coverage report
```

**145 tests across 16 test files — all passing.**

| Test File | Tests | Coverage Area |
|---|---|---|
| `LoginBrandingPanel.test.tsx` | 3 | Brand name and tagline rendering |
| `LoginForm.test.tsx` | 17 | Rendering, validation, submission, error clearing, loading state |
| `LoginView.test.tsx` | 5 | Login success/failure, validation, navigation, error clearing |
| `timesheetUtils.test.ts` | 23 | `getDerivedStatus`, `getActionLabel`, `parseMockDate`, `formatWeekDateRange`, `formatInputDate`, `enrichTimesheets` |
| `DateRangeFilter.test.tsx` | 7 | Button label, popover open/apply/clear |
| `StatusFilter.test.tsx` | 9 | Button label, all option rendering, onChange callbacks |
| `TimesheetRow.test.tsx` | 9 | Week number, date, status chips, action labels, click handler |
| `TimesheetsTable.test.tsx` | 5 | Loading spinner, empty state, column headers, row rendering |
| `TablePagination.test.tsx` | 10 | Previous/Next enabled/disabled, page buttons, per-page selector, ellipsis |
| `TimesheetsView.test.tsx` | 9 | Full flow: loading, data render, status filter, navigation, error, empty state |
| `weeklyTimesheetUtils.test.ts` | 16 | `getChipColor`, `toInputDate`, `formatWeekRange`, `groupByDate`, `sortDates`, `entryToFormData` |
| `WeekProgressBar.test.tsx` | 7 | Hours label, percentage calculation, 100% clamp, bar width |
| `TimesheetEntryItem.test.tsx` | 7 | Task name, hours, project chip, menu click, deleting spinner |
| `DateEntriesGroup.test.tsx` | 6 | Date heading, entry list, add button, divider toggle |
| `EmptyEntriesState.test.tsx` | 3 | Empty message, add button click |
| `WeeklyTimesheetView.test.tsx` | 9 | Full flow: loading, data render, progress bar, delete entry, empty state |

---

## Styling Approach

- **Tailwind CSS v4** handles all layout, spacing, typography, and colour utilities
- **MUI v5** is used for complex interactive components (Table, Dialog, TextField, Chip, etc.) with `sx` props for MUI-specific overrides
- **Inter** is loaded from Google Fonts and set as the global font family via `@theme` in `global.css`
- No CSS Modules — all custom styling lives in Tailwind utility classes

---

## Coding Standards

- ESLint with `@typescript-eslint`, `react`, `react-hooks`, and `prettier` plugins
- Prettier — `printWidth: 85`, `semi: true`, `tabWidth: 2`, `arrowParens: "always"`
- Folder structure: `atoms/` → `components/` → `views/`
- Each view is split into an **orchestrator** (owns state/handlers) + **sub-components** (presentational)
- Pure utility functions extracted to `utils/` folders for independent testability
- API service layer — mock data is never imported directly in components
