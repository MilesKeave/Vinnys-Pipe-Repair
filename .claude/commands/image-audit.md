# Image Audit

Checks image health across `jobs.json` and all built HTML pages. Catches missing files before they ship to production, non-SEO filenames, and alt text gaps.

**Checks:**
- Missing photo files referenced in published `jobs.json` entries → ERROR
- Missing photo field on published job story → ERROR
- `<img>` src in built HTML pointing to a file not in dist/ → ERROR
- Non-SEO filenames (IMG_xxxx, DSC_xxxx, screenshot, photo, image) → WARN
- `<img>` with empty or missing alt text on content images → WARN
- `<img>` with alt text under 10 characters → WARN

---

## Step 1 — Run the audit

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site && node scripts/image-audit.js 2>&1
```

Must be run AFTER `astro build` (checks dist/ output).

**Pass condition:** `RESULT: PASS` with no ERRORs.
**Soft pass:** `PASS (with warnings)` — review, continue.
**Fail condition:** any ERROR — record, continue.

---

## Step 2 — Interpret results

### ERROR: MISSING_PHOTO_FILE
A published job story's `photo` field references a file that doesn't exist in `public/images/`. This would deploy a broken image on the live job story page.

**Fix:** Either add the actual photo file to `public/images/` using the correct SEO filename, or update `photo` field to point to the right file.

### ERROR: MISSING_PHOTO_FIELD
A published job story has no `photo` field. Every job story requires a real photo — a photo Vinny took on the job.

**Fix:** Add the photo to `public/images/` and add the `photo` and `photoAlt` fields to the jobs.json entry. SEO filename pattern: `[area]-[service]-[detail].jpg`.

### ERROR: BROKEN_IMG_SRC
An `<img>` tag in the built HTML points to a file not found in dist/. Would render a broken image on the live site.

**Fix:** Find the image reference in the source template and fix the path, or add the missing file.

### WARN: NON_SEO_FILENAME
A photo in jobs.json uses a generic filename (IMG_4321.jpg, DSC_0001.jpg, screenshot.png, etc.).

**Fix:** Rename to the SEO pattern: `[area]-[service]-[detail].jpg`
- Example: `mott-haven-drain-cleaning-main-line-blockage.jpg`
- Example: `fordham-pipe-repair-galvanized-two-family.jpg`
- Update the `photo` field in jobs.json to match

### WARN: EMPTY_ALT / SHORT_ALT
A content image has no alt text or very short alt text.

**Good alt text pattern:**
```
"Vinny replacing deteriorated cast iron drain pipe in a Mott Haven pre-war apartment"
```

**Bad alt text:**
```
""  ←  empty
"drain"  ←  too short
"photo"  ←  generic
```

---

## Step 3 — Report findings

For each non-PASS result, show:
- The affected file or jobs.json entry
- The exact issue
- The fix in one line

If all pass:
```
✅ Image audit clean — all photos accounted for, no broken sources.
```

---

## When to run

- Before every production deploy (called from `/pre-deploy` as Step 7)
- After adding new job stories (verify the photo file exists before `published: true`)
- After receiving a batch of new job photos from Vinny
