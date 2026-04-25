# GPT3-EPIC-101069 — Release checklist (Weekly Reports performance & crash resilience)

## Preconditions
- [ ] Jira scope and success metrics reviewed and current (link epic + stories).
- [ ] Owner(s) assigned for backend, frontend, QA.

## Instrumentation & monitoring
- [ ] Dashboards for `weekly_reports_load_p95_ms` and error/crash metrics are created.
- [ ] Alerts for regressions (load p95, error rate, crash-free sessions) are configured.
- [ ] Logging includes enough context to debug slow loads/crashes (non-PII).

## Implementation readiness
- [ ] Performance changes are behind a feature flag (if rollout risk warrants it).
- [ ] Worst-case dataset tested locally/staging (document fixture or steps).
- [ ] Cross-browser sanity completed (Chrome/Firefox/Safari).

## QA sign-off
- [ ] QA test plan executed on staging with representative data.
- [ ] Crash scenario verified as fixed OR mitigated with safe fallback UX.
- [ ] Regression test cases added/updated (unit/integration/e2e as appropriate).

## Rollout
- [ ] Canary enabled for a small cohort; metrics monitored for 24–72 hours.
- [ ] Rollback plan documented (feature flag off or revert strategy).
- [ ] Full rollout completed; post-release monitoring for 7 days.

## Post-release
- [ ] Success metrics reviewed 7 and 30 days after rollout.
- [ ] Follow-up issues filed for any residual performance/reliability debt.

