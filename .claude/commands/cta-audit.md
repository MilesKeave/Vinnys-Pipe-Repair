# CTA Audit — Conversion Coverage Check

Scans every Vinny's Pipe Repair page source file for phone, email, and CTA button coverage. Reports gaps by severity.

**Note:** The nav call button is global in Header.astro — this audit checks for mid-page and bottom CTAs that pages should have independently. The emergency bar is also global but its presence should still be verified on key pages.

**Grades:** PASS · GOOD (1 gap) · WEAK (2+ gaps) · FAIL (missing phone link)

---

## Step 1 — Run the audit

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site && node scripts/cta-audit.js 2>&1
```

---

## Step 2 — Interpret results

- **FAIL** — missing phone link entirely. Fix before any deploy.
- **WEAK** — missing multiple CTA elements. Prioritize after FAILs.
- **GOOD** — one minor gap. Fix when the page is next touched.
- **PASS** — no action needed.

**Priority pages for CTA coverage (fix FAILs/WEAKs here first):**
1. /emergency/ — highest priority, 24/7 call required
2. All service pages (drain-cleaning, pipe-repair, emergency-plumbing, water-heater, boiler-service)
3. All area hub pages (bronx, westchester, neighborhood pages)
4. All service×area pages
5. Blog posts
6. Homepage

---

## Step 3 — Report findings

Produce a table of all non-PASS pages:

```
Page                                          Grade   Issues
──────────────────────────────────────────────────────────────
service-areas/[area]/[slug].astro             GOOD    no mid-page CTA
```

Then for each FAIL or WEAK page, a one-line specific fix:

> `service-areas/[area]/[slug].astro` — Add bottom CTA block with `tel:+16469384496` and `/contact` link.

---

## Step 4 — Prioritize

1. FAILs first — no phone link is a conversion blocker
2. WEAKs on /emergency/ and service pages
3. WEAKs on area hub and service×area pages
4. WEAKs on blog posts
5. GOOD — note but don't block

**Emergency page special check:** The /emergency/ page should have a phone CTA above the fold, in the middle of the page, and at the bottom — three CTAs minimum. A WEAK on /emergency/ is treated as a FAIL.

If all pages are PASS or GOOD, confirm the site is in a healthy conversion state.
