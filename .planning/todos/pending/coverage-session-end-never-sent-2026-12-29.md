# Analytics loses session_end and the last events on every exit

Severity: medium. Source: `.planning/audits/coverage-2026-12-29.md` C2, checked at `88689c7`.

## Evidence
- `endSession` in `index.html` sets `state.enabled = false`, then calls `flush()`, whose first line returns when `!state.enabled`. So nothing is sent on `pagehide`.
- Lost: `session_end` (always, so no session length is ever recorded) and events queued since the last flush, up to 5 s. An `outbound` click that leaves the page in the same tab is the typical one. A flush on `visibilitychange` only helps when it fires before `pagehide`.
- Seen in the DOM stub (`test/analytics.test.js`, "BUG C2"); not checked in a browser or in PostHog.
- The module is marked as the shared fleet module, "do not fork per game", so other Dawn products that inline it probably have the same bug (not checked).

## Do
In the shared source, flush before disabling, then re-inline it here. Delete the `todo` option of the test.
