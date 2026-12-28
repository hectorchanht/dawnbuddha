# No sitemap and no structured data

Severity: low. Source: `.planning/audits/drift-2026-12-28.md` D11, checked at `123b934`.

## Evidence
- The Dawn consistency template asks public pages for both. `/sitemap.xml` answers 404, `robots.txt` names no sitemap, and `index.html` has no JSON-LD.
- `?life=` pages share the home page's title, preview and canonical URL (`index.html:4-12`).

## Do
Add `sitemap.xml` (and its `_routes.json` entry through `dawn-publish sync`) and JSON-LD. Decide whether each life deserves its own page.
