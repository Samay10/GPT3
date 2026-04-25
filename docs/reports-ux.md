# Reports UX (GPT3-DESIGN-101069)

## Goal
Reduce customer pain around **Reports** by clarifying what’s available, making state transitions explicit, and providing an obvious recovery path when data can’t be loaded.

This repo is a front-end demo; the `Reports` UI is implemented as a modular component with an injectable data fetcher.

## Revised UX flow
1. **Navigate to Reports** via navbar anchor (`#reports`).
2. **Initial load** starts immediately on mount.
3. **List view** shows report cards when data is available.
4. **Details view** opens when a report card is selected (inline “dialog” panel).
5. **Close details** returns the user to the list view (no re-fetch).
6. **Retry** is available on failures and re-attempts the fetch.

## UI states (loading / error / empty)

### Loading
- Trigger: initial mount or user-initiated `Retry`
- UI: “Loading reports…” headline + helper text
- Accessibility: `aria-busy="true"`

### Error
- Trigger: fetch rejects (network/server/timeout)
- UI: “Couldn’t load reports” + error message (if provided) + `Retry` button
- Accessibility: `role="alert"`

### Empty
- Trigger: fetch succeeds but returns an empty array
- UI: “No reports yet” + helper text + “Create report” CTA (stub)

### Success
- Trigger: fetch succeeds and returns one or more reports
- UI: grid of report cards; selecting a card opens details panel

## Edge cases to validate
- **Slow load**: loading state persists without layout jump.
- **Intermittent failures**: error state provides recovery; repeated retries do not crash the UI.
- **Empty result set**: empty state is distinct from error.
- **Invalid payload**: non-array payload is treated as empty (defensive default).
- **Unmount during fetch**: no React warnings about setting state after unmount.

## Engineering handoff notes
- Entry point: `src/containers/reports/Reports.jsx`
- Hook/state machine: `src/containers/reports/useReports.js`
- Styling: `src/containers/reports/reports.css`

### Component API
- `Reports({ fetchReports })`
  - `fetchReports` (optional): `() => Promise<Array<Report>>`
  - Defaults to a demo fetcher returning local sample data after a short delay.

### Data contract (minimum)
```ts
type Report = {
  id: string;
  title: string;
  description?: string;
  updatedAt?: string; // ISO timestamp
  status?: string;    // e.g. "Ready", "Draft"
  metrics?: Array<{ label: string; value: string }>;
};
```

### Integration points
- Replace `fetchReports` with a real API call when wiring to backend.
- “Share” and “Export” buttons are present as placeholders (no side effects yet).

