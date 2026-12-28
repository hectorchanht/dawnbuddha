# Motion ignores the reduced-motion setting

Severity: low. Source: `.planning/audits/drift-2026-12-28.md` D12, checked at `123b934`.

## Evidence
- `index.html:31` pulses forever and `index.html:354` always scrolls smoothly. `prefers-reduced-motion` appears nowhere in the file.

## Do
Under `prefers-reduced-motion: reduce`, stop the pulse and use instant scrolling.
