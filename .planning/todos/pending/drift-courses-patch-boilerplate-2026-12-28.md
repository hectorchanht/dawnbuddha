# Six clones, all one hand-copied patch pattern

Severity: low. Source: `.planning/audits/drift-2026-12-28.md` D10, checked at `123b934`.

## Evidence
- The reported top pairs are `courses.js:63` with `:76`, `:104` and `:114`. The find-a-course loop appears 7 times (`:40`, `:56`, `:68`, `:81`, `:95`, `:109`, `:120`), and so does the renumbering loop (`:49`, `:64`, `:77`, `:91`, `:105`, `:115`, `:128`).
- No shared Dawn module does this. Reuse one local helper, or fold the finished patches into the course data.

## Do
Fold the finished patches into the course data, or extract one helper. Compare the resulting `EXTRA_COURSES` before and after: it must be identical. Re-run dup-sweep; the count must fall below 6.
