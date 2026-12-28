# Analytics promises an opt-out that does not exist

Severity: high. Source: `.planning/audits/drift-2026-12-28.md` D1, checked at `123b934`.

## Evidence
- `index.html:522` says "opt-out in footer/settings" and `index.html:538` says a settings toggle must call `DA.setOptOut`.
- `setOptOut` is only defined and exported (`index.html:700`, `:717`); nothing calls it, and the footer has no such control. PostHog is live (`index.html:544`).
- A visitor's only way out is the browser's Do Not Track setting.

## Do
Add a visible opt-out in the footer that calls `DA.setOptOut(true/false)` and shows the current state. The footer is shared chrome, so use `dawn-chrome.json` or ask for it fleet-wide.
