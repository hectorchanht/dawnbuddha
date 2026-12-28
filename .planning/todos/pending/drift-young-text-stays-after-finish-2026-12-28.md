# The age-3 text stays on screen after a sage life is finished

Severity: medium. Source: `.planning/audits/drift-2026-12-28.md` D3, checked at `123b934`.

## Evidence
- `index.html:389` returns early for a finished life, before `index.html:396` hides or refills `#jYoung`.
- Probe: finishing Confucius or Jesus leaves the last chapter's "FOR THE YOUNGEST" text under the completion message. Shiva, which has no `young` layer, is fine.

## Do
Clear and hide `#jYoung` before the early return. Add a test that finishes a sage life.
