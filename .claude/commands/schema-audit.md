# Schema Audit — JSON-LD Validity + Canonical Consistency

Runs the schema audit script against the built Vinny's Pipe Repair site, then interprets every issue with a specific one-line fix — not just raw output.

---

## Step 1 — Build (if dist/ is stale or missing)

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site
ls -lt dist/ 2>/dev/null | head -3
```

If dist/ is missing or stale, rebuild:

```bash
npm run build 2>&1 | tail -20
```

If the build fails, stop. Report: **BLOCKED — build failed** and show the error.

---

## Step 2 — Run the schema audit script

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site && node scripts/audit-schema.js 2>&1
```

Capture the full output.

---

## Step 3 — Interpret and fix

For every ERROR or WARN in the output, provide:

| Field | What to say |
|---|---|
| File | The HTML page path (e.g. `blog/why-does-my-drain-keep-backing-up/index.html`) |
| Schema type | `@type` value |
| Issue | What is wrong |
| Fix | Exactly where in the source to fix it and what to change — one line |

### Common issues and their fixes

**`url does not match page canonical (trailing slash mismatch)`**
Fix: In the template generating this page type, add or remove the trailing slash from the `url` field in the schema object so it matches the canonical. Check `src/pages/blog/[slug].astro` for BlogPosting, or `src/pages/services/[slug].astro` for Service schema.

**`url uses wrong domain`**
Fix: The schema `url` is hardcoded or constructed with the wrong origin. Find the template generating this schema and ensure the URL starts with `https://vinnyspiperepairdraincleaning.com`.

**`url uses http:// instead of https://`**
Fix: Change the URL construction to use `https://`.

**`missing required field: "datePublished"`**
Fix: In the template, ensure `datePublished` is set from the content frontmatter. For blog posts, check `src/pages/blog/[slug].astro`. The date must be converted to ISO 8601 before use.

**`datePublished is not ISO 8601 format`**
Fix: The date string is not in `YYYY-MM-DD` format. In the template, convert using:
```js
const isoDate = new Date(entry.data.date + ' 00:00:00 UTC').toISOString().split('T')[0];
```

**`missing required field: "provider"` (Service schema)**
Fix: Every Service schema must have a `provider` object pointing to the business entity. Add:
```json
"provider": { "@type": "Plumber", "name": "Vinny's Pipe Repair & Drain Cleaning", "@id": "https://vinnyspiperepairdraincleaning.com/#business" }
```

**`provider missing required "address"`**
Fix: The `provider` object exists but is missing the `address` sub-object. Add the full address from `src/data/business.json`.

**`address missing required field: "streetAddress"` (or other sub-fields)**
Fix: The address object is incomplete. Reference `src/data/business.json` and ensure all four fields are present: `streetAddress`, `addressLocality`, `addressRegion`, `postalCode`.

**`itemListElement[N] missing "item" URL`**
Fix: In the BreadcrumbList, each item must have a full `item` URL. Check the breadcrumb schema in the affected template and add the missing URL to that list item.

**`JSON-LD parse error`**
Fix: The JSON-LD block is malformed. Open the page in a browser, view source, copy the raw `<script type="application/ld+json">` block, and paste into jsonlint.com to identify the syntax error. Then trace it back to the template.

**`author @type is Organization, not Person`**
Fix: Blog post BlogPosting schema must use Person author, not Organization. Check `src/pages/blog/[slug].astro` and ensure the author object uses `"@type": "Person"` with the `@id` matching Vinny's Person schema on the about page.

---

## Step 4 — Report

End with a summary table:

```
SCHEMA AUDIT — Vinny's Pipe Repair & Drain Cleaning
Pages scanned: N
Pages with JSON-LD: N
Errors: N  ← must be 0 before deploy
Warnings: N

STATUS: PASS / FAIL
```

If FAIL, list every error with its specific fix instruction. Do not just echo the script output — translate each error into an actionable fix referencing the actual source file.

If PASS with warnings, list the warnings as "fix before next deploy" items.

---

## When to run

- Before any production deploy (also runs as Step 3 in `/pre-deploy`)
- After changing any page template that generates schema
- After adding new schema types or fields
- After any change to `business.json`, `services.json`, or `areas.json`
