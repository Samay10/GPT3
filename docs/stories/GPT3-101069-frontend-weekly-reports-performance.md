# Story — Frontend: Weekly Reports performance & crash resilience

## Jira
- Epic: GPT3-EPIC-101069
- Story: TBD

## Objective
Improve weekly reports perceived performance and prevent dashboard crashes during weekly report loads.

## Proposed work
- Add client-side instrumentation for weekly report load + render timings.
- Reduce over-rendering (memoization, split components, avoid expensive recalcs).
- Move heavy transforms off the main thread if needed (e.g., chunking/defer).
- Add virtualization/pagination for long lists if applicable.
- Add defensive UI states for partial/invalid data.

## Acceptance criteria
- Weekly report load metrics are emitted (timings + error categories).
- The weekly reports view does not perform large synchronous work on initial mount (verified via profiling notes).
- Crash is prevented or handled gracefully with an error boundary/fallback in the weekly reports path.

