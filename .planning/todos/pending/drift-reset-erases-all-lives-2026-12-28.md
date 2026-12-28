# "Start the garden over" erases every life, with no confirm

Severity: high. Source: `.planning/audits/drift-2026-12-28.md` D2, checked at `123b934`.

## Evidence
- `index.html:515` replaces the whole save with `fresh()` on one tap: chapter progress in all 11 lives and collected seeds, not only the garden.
- The label speaks only of the garden, while both READMEs promise progress is saved per life. There is no undo.
- Probe: after 8 Buddha chapters, one tap put the Buddha back at chapter 0.

## Do
Reset only the garden and keep `prog`, `jch`, `jpicked` and `inv`; or name everything that will be lost and ask for confirmation.
