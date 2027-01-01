# Pre-Deploy SEO Audit — Go / No-Go

Runs every SEO and conversion audit in sequence before any production deploy. Returns a single verdict: **DEPLOY** or **BLOCK**.

A deploy is blocked if any audit reports an ERROR. Warnings are surfaced but do not block — they must be reviewed and accepted or fixed before deploy.

---

## Project root

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site
```

All commands below run from this directory.

---

## Run order

Run each step in sequence. Do not skip a step if a previous one failed — run all of them so the full picture is visible. Collect results, then give the final verdict at the end.

---

### Step 1 — Build

```bash
npm run build 2>&1
```

**Pass condition:** exits cleanly with no TypeScript or Astro errors.
**Fail condition:** any error in the output, or a non-zero exit code.

If the build fails, stop here. Report: **BLOCK — build failed** with the exact error.

---

### Step 2 — SEO pre-flight (on-page technical)

```bash
node scripts/seo-preflight.js 2>&1
```

Checks every built HTML page for:
- Missing or generic title tags
- Missing H1, or multiple H1s
- Missing canonical or wrong origin
- Duplicate titles/canonicals across pages
- Accidental noindex on indexable pages
- Staging/localhost URLs in page content
- Broken internal links
- Sitemap and robots.txt presence

**Pass condition:** "PASS — All pre-flight checks clean."
**Soft pass:** "PASS (with warnings)" — note all warnings, continue.
**Fail condition:** "FAIL — N error(s)" — record errors, continue.

---

### Step 3 — Schema audit (JSON-LD validity)

```bash
node scripts/audit-schema.js 2>&1
```

Checks every JSON-LD block on every built page for:
- Required fields per schema type (Plumber, LocalBusiness, Service, Article, BlogPosting, BreadcrumbList, FAQPage, WebSite)
- ISO 8601 date formats on datePublished/dateModified
- Valid address sub-objects
- schema `url` field matches page canonical exactly
- All schema URLs use production HTTPS domain (catches localhost/staging/http leaks)
- BreadcrumbList item completeness
- Offers node present on Service schemas

**Pass condition:** "Schema audit passed"
**Fail condition:** "Schema audit FAILED" — record errors, continue.

---

### Step 4 — CTA audit (conversion coverage)

```bash
node scripts/cta-audit.js 2>&1
```

Checks every page source for phone link, email/contact link, and CTA button presence.

**Pass condition:** 0 FAIL, 0 WEAK grades.
**Soft pass:** GOOD grades only — note, continue.
**Fail condition:** any FAIL or WEAK grade — record, continue.

---

### Step 5 — pSEO / content quality audit

```bash
node scripts/pseo-audit.js --ci 2>&1
```

Checks blog post depth, answer-first quality, service links, and job story coverage.

**Pass condition:** exits 0, no CRITICAL issues.
**Fail condition:** exits 1 (CRITICAL issues) — record, continue.

---

### Step 6 — Internal links audit (orphan detection)

```bash
node scripts/internal-links-audit.js --ci 2>&1
```

Checks every built HTML page for inbound link counts. Flags pages that are built but unreachable through site navigation.

Checks:
- Published job story with 0 inbound links → ERROR (orphan — will not be crawled)
- Service×area page with ≤1 inbound link → WARN
- Service page with 0 inbound links → WARN
- Area hub with 0 inbound links → WARN

**Pass condition:** "RESULT: PASS" with no ERRORs.
**Soft pass:** "PASS (with warnings)" — note all warnings, continue.
**Fail condition:** any ERROR — record, continue.

---

### Step 7 — Image audit (missing files & alt text)

```bash
node scripts/image-audit.js --ci 2>&1
```

Checks image health across jobs.json and all built HTML pages.

Checks:
- Photo field in published jobs.json missing or pointing to a non-existent file → ERROR
- `<img>` src in built HTML pointing to a missing file → ERROR
- Non-SEO filenames (IMG_xxxx, DSC_xxxx, etc.) → WARN
- Empty or very short alt text on content images → WARN

**Pass condition:** "RESULT: PASS" with no ERRORs.
**Soft pass:** "PASS (with warnings)" — note all warnings, continue.
**Fail condition:** any ERROR — record, continue.

---

### Step 8 — answerBox quality audit (GEO / AI-citation readiness)

Run the `/answerbox-audit` skill against all published job stories.

Evaluates whether sentence 1 of each answerBox directly answers its headline question. AI-evaluated — cannot be scripted.

**Pass condition:** 0 FAIL entries.
**Soft pass:** WARN entries only — note, continue.
**Fail condition:** any FAIL entry — record as WARN in final verdict (does not block deploy, but must be fixed before next GBP post for that story).

---

### Step 9 — Dead link scan (404 detection)

```bash
node scripts/link-checker.js --ci 2>&1
```

Crawls every built HTML page, extracts all internal `<a href>` links, and verifies each destination exists in `dist/client/`. Catches links that would return 404 in production.

Checks:
- Every internal href on every page verified against `dist/client/`
- Skipped automatically: external URLs, `mailto:`, `tel:`, `#` anchors, asset extensions
- `/404/` page excluded as a source

**Pass condition:** "RESULT: PASS — No broken internal links found."
**Fail condition:** "RESULT: FAIL — N broken link(s) found:" — record all broken source → destination pairs, continue.

---

### Step 10 — NAP audit (name, address, phone, email, license consistency)

```bash
node scripts/nap-audit.js --ci 2>&1
```

Checks all `src/` files against the canonical NAP in `src/data/business.json`.

Checks:
- Phone number: flags any format that isn't `(646) 938-4496` or `+16469384496` in a phone context
- Wrong phone number: any 646 number that isn't `938-4496` in a phone context
- Business name: variations like "Vinnys Pipe Repair" (missing apostrophe) or "Vinny Pipe Repair" (missing possessive)
- Address: street number or zip that differs from the confirmed address in business.json
- Email: any address that isn't the confirmed business email
- Stale year references: "X years ago" in business-context copy that will go stale

**Pass condition:** "NAP audit passed"
**Soft pass:** "PASS (with warnings)" — note warnings, continue.
**Fail condition:** "FAIL" with error count — record errors, continue.

---

### Step 11 — Source link checker (external citation audit)

```bash
node scripts/source-link-checker.js --ci 2>&1
```

Checks every external URL cited in blog posts, pages, and templates. Verifies each is still live (not 404/410/5xx).

**Pass condition:** "RESULT: PASS — All N external source links are live."
**Soft pass:** "PASS (with warnings)" — 403s from bot-blocked domains. Review manually.
**Fail condition:** "FAIL — N broken link(s)" — record errors, continue.

---

## Final verdict

After all eleven steps, produce a structured report:

```
PRE-DEPLOY AUDIT — Vinny's Pipe Repair & Drain Cleaning
══════════════════════════════════════════════════════

Step 1  — Build              [ PASS / FAIL ]
Step 2  — SEO pre-flight     [ PASS / WARN / FAIL ]
Step 3  — Schema             [ PASS / WARN / FAIL ]
Step 4  — CTA coverage       [ PASS / WARN / FAIL ]
Step 5  — pSEO / content     [ PASS / WARN / FAIL ]
Step 6  — Internal links     [ PASS / WARN / FAIL ]
Step 7  — Image audit        [ PASS / WARN / FAIL ]
Step 8  — answerBox quality  [ PASS / WARN / FAIL ]
Step 9  — Dead links (404)   [ PASS / FAIL ]
Step 10 — NAP audit          [ PASS / WARN / FAIL ]
Step 11 — Source links       [ PASS / WARN / FAIL ]

══════════════════════════════════════════════════════
VERDICT: DEPLOY / BLOCK
```

### DEPLOY
All steps passed (warnings acceptable). State:

> Safe to deploy. No blocking issues found.

Then list any warnings as "review before next deploy" items — one line each.

### BLOCK
One or more steps failed. State:

> Deploy blocked. Fix the following before pushing to production:

List every ERROR grouped by step. For each:
- The exact file / page affected
- The check that failed
- A one-line specific fix

---

## Deploy command (after DEPLOY verdict)

Push to main — Vercel deploys automatically via Git integration.

---

## When to run this

- Before every production deploy, no exceptions
- After adding new blog posts, job stories, or service pages
- After any template change touching title, canonical, schema, or CTA elements
- After bulk data changes to jobs.json, services.json, or areas.json
