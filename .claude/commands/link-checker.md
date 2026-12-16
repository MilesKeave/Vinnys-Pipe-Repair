# Link Checker — Dead Link Scan

Crawls every built HTML page in `dist/`, extracts every internal `<a href>` link, and verifies each destination exists. Catches links that would return 404 in production before they ship.

---

## What it checks

- Every HTML file in `dist/` is scanned as a source page
- Every `<a href="...">` pointing to an internal path is extracted
- Each destination is verified to exist in `dist/` (as `{path}/index.html`, `{path}.html`, or exact file)
- Skipped automatically: external links (`http://`, `https://`), `mailto:`, `tel:`, anchors (`#`), and asset file extensions (`.css`, `.js`, `.jpg`, `.webp`, etc.)
- `/404/` is excluded as a source — it's intentionally a dead-end

## What counts as broken

- `/services/slug/` where the page wasn't built
- A job story linked from the portfolio grid that was removed without updating the link
- Any internal href pointing to a path not present in `dist/`

## Severity

**ERROR** — any broken internal link → **BLOCK**.

---

## Run it

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair
node scripts/link-checker.js --ci 2>&1
```

If the script doesn't exist yet (pre-launch state): **SKIP — script not found**, note it, continue.

**Pass condition:** `RESULT: PASS — No broken internal links found.`
**Fail condition:** `RESULT: FAIL — N broken link(s) found:` followed by source → destination pairs.

---

## How to fix

For each reported broken destination:
1. Does a matching page exist in `src/pages/`? If yes → check the build included it in `dist/`
2. Was the page intentionally removed? → Update or remove all links pointing to it
3. Is it a slug mismatch (trailing slash inconsistency)? → Align the href with the actual built path
4. Rebuild, then re-run: `node scripts/link-checker.js --ci`
