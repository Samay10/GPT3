# GPT3-EPIC-101069 — Dashboard Slow Loading Weekly Reports Sometimes Crashes (Delivery Plan)

## Epic summary
Dashboard is slow when loading weekly reports and sometimes crashes. This epic tracks the approved idea from scope to release and focuses on reducing customer pain around **Reports** and improving measurable outcomes for the impacted segment.

## Metadata
- Jira: GPT3-EPIC-101069 (Epic)
- Priority: Medium
- Approved by: samayashar@local
- Dependencies: none
- Created: 2026-04-25
- Target ship window (provisional): 2026-05-22 to 2026-06-05

## Problem statement
- Symptom: Weekly reports load slowly on the dashboard; in some cases the dashboard crashes during/after loading weekly reports.
- Customer impact: Higher wait time, higher abandonment, and negative reliability perception in the “reports” flow.
- Why now: `build_new_feature` for reports indicates pain=0.51 (reach=0.00, urgency=0.00); upcoming reports feature work increases exposure to this flow.

## Goals (in scope)
1. Reduce perceived and measured load time for **Weekly Reports** on the dashboard.
2. Prevent crashes associated with loading/rendering weekly reports (treat as Sev2 reliability issue for affected users).
3. Add enough instrumentation to make performance and crash-rate improvements measurable and regression-detectable.

## Non-goals (out of scope)
- Major redesign of the dashboard UI/IA beyond what’s required to unblock performance and reliability.
- New report features unrelated to weekly reports performance/crash behavior.

## Success metrics (measurable outcomes)
These are the success metrics to track during rollout; baselines should be filled in during instrumentation work.

### Performance
- `weekly_reports_load_p95_ms` (p95 time from navigation to weekly report content rendered): **Target ≤ 2000ms** on production for the impacted segment.
- `weekly_reports_load_timeout_rate` (fraction of loads exceeding 10s): **Target ≤ 1%**.

### Reliability
- `weekly_reports_crash_free_sessions` (crash-free sessions when entering weekly reports): **Target ≥ 99.9%**.
- `weekly_reports_js_error_rate` (JS errors per 1k weekly report loads): **Target ≤ 1 / 1000**.

### Customer pain proxy (operational)
- Support/contact rate tagged “weekly report crash/slow”: **Target −50%** within 30 days of release (relative to baseline).

## Design / engineering approach (high level)
- Instrument: Add timing spans around weekly report fetch + transform + render; capture error categories.
- Reduce work on the main thread: avoid large synchronous transforms and over-rendering.
- Reduce payload/work: paginate/virtualize long lists, avoid fetching unnecessary fields, and cache where safe.
- Guardrails: defensive rendering for partial data; graceful error states; circuit-breaker style fallbacks if data is too large.

## Linked stories (design/backend/frontend/QA)
Repo-local story stubs are linked below; replace “TBD” with Jira story keys once created.
- Design: `docs/stories/GPT3-101069-design-weekly-reports-performance.md` (Jira: TBD)
- Backend: `docs/stories/GPT3-101069-backend-weekly-reports-performance.md` (Jira: TBD)
- Frontend: `docs/stories/GPT3-101069-frontend-weekly-reports-performance.md` (Jira: TBD)
- QA: `docs/stories/GPT3-101069-qa-weekly-reports-performance.md` (Jira: TBD)

## Milestones (provisional)
- 2026-04-29: Baseline instrumentation shipped behind a flag (or dark-launched).
- 2026-05-09: Performance improvements implemented + verified on staging with representative data.
- 2026-05-16: Reliability fixes implemented + crash reproduction eliminated (if reproducible).
- 2026-05-23: Canary rollout + monitoring.
- 2026-06-05: Full rollout + post-release review.

## Risks & mitigations
- Risk: Performance regressions vary by dataset size / device class.
  - Mitigation: test with worst-case fixtures; track p95/p99; add regression guard thresholds in CI where possible.
- Risk: Crash is non-deterministic and hard to reproduce.
  - Mitigation: add crash breadcrumbs + error categorization; isolate heavy transforms; add safe fallbacks.

## Release checklist
See `docs/release/GPT3-EPIC-101069-release-checklist.md`.

