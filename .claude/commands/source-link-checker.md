# Source Link Checker — External Citation Audit

Verifies every external URL cited in blog posts, service pages, and templates is still live. Catches broken government links, dead third-party sources, and removed articles before they ship as 404s on the live site.

---

## What it checks

- Every `.md` blog post in `src/content/blog/` — markdown links, inline hrefs, and bare URLs in Sources sections
- Every `.astro` page in `src/pages/` — external `<a href="https://...">` links
- Each URL is checked with a HEAD request using a browser user-agent
- Follows one redirect (301/302) to verify the final destination

## What it skips

- Internal links (starting with `/`)
- `tel:`, `mailto:`, `sms:` links
- Google Analytics, Tag Manager, schema.org URLs
- Known bot-blocked domains (LinkedIn, Fixr, HomeAdvisor) — these return 403 to automated requests but are live

## Severity

- **ERROR** — any URL returning 404, 410, or 5xx. These are genuinely broken and will be flagged by Ahrefs, hurt E-E-A-T credibility, and may indicate the cited source no longer supports the claim. → **BLOCK**
- **WARN** — URLs returning 403 from unknown domains (possible bot block). Review manually.
- **PASS** — URL returns 200 or redirects to a 200.

---

## Run it

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair
node scripts/source-link-checker.js --ci 2>&1
```

**Pass condition:** `RESULT: PASS — All N external source links are live.`
**Soft pass:** `RESULT: PASS (with warnings)` — review 403s manually.
**Fail condition:** `RESULT: FAIL — N broken link(s) found.` — fix before deploy.

---

## How to fix

For each broken URL:
1. Search the web for the same content at its new location (sites reorganize URLs frequently)
2. If the page moved, update the href to the new URL
3. If the page is genuinely gone, find an equivalent authoritative source
4. If no replacement exists, remove the link and the claim it supported (or cite a different source)
5. Re-run: `node scripts/source-link-checker.js`

Common patterns:
- **nyc.gov** reorganizes frequently — search `site:nyc.gov` for the topic
- **energy.gov** moved content to new URL structures — search `site:energy.gov` for the topic
- **Blog posts** by third parties get deleted — find an alternative authoritative source
