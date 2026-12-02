# Internal Links Audit

Scans every built HTML page for inbound link counts per URL. Flags orphan pages and under-linked pages. Must be run AFTER `astro build`.

**Checks:**
- Job story pages with 0 inbound links → ERROR (will never be crawled or discovered)
- Service×area pages with ≤1 inbound link → WARN
- Service pages with 0 inbound links → WARN
- Area hub pages with 0 inbound links → WARN
- Any other content page with 0 inbound links → WARN

---

## Step 1 — Run the audit

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site && node scripts/internal-links-audit.js 2>&1
```

**Pass condition:** `RESULT: PASS` with no ERRORs.
**Soft pass:** `PASS (with warnings)` — review each warning, continue.
**Fail condition:** any ERROR — record, continue.

---

## Step 2 — Interpret results

### ERROR: JOB_ORPHAN
A published job story has zero inbound links. This is a critical gap — the page is built and in the sitemap but nothing links to it.

**Fix:** Check that `published: true` is set correctly in jobs.json. The area hub and service×area page auto-link to published stories. If it's still orphaned, verify the areaSlug and services[0] match a real area and service slug in areas.json and services.json.

### WARN: SVC_AREA_THIN
A service×area page has only 1 inbound link. Typically this means only the area hub links to it.

**Fix:** Add a link from the sitewide service page (e.g. `/services/drain-cleaning/`) to the specific area page where appropriate.

### WARN: SERVICE_ORPHAN
A service page has 0 inbound links from any content page.

**Fix:** Add a link from the services hub (`/services/`) and from relevant area pages.

### WARN: AREA_ORPHAN
An area hub has no inbound links. Usually means it's been added to areas.json but not yet linked from the area grid on the homepage or service-areas hub.

---

## Step 3 — Report findings

Produce a structured output showing each issue with the exact URL and fix:

```
[ERROR] /service-areas/mott-haven/some-job/
  → Job story has 0 inbound links
  Fix: verify published: true in jobs.json; check area hub listing

[WARN] /services/drain-cleaning/
  → Service page has 0 inbound links
  Fix: link from /services/ hub and from relevant area pages
```

If all pages pass, confirm clean:
```
✅ Internal links clean — all pages reachable through site architecture.
```

---

## When to run

- Before every production deploy (called from `/pre-deploy` as Step 6)
- After publishing a new job story
- After adding a new service or area
- Monthly link architecture review
