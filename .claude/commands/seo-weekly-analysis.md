# SEO Weekly Analysis

Analyze the latest GA4 and GSC reports for Vinny's Pipe Repair & Drain Cleaning and produce specific, prioritized SEO recommendations based on the data — no generic advice.

## Load the data

```bash
ls -t /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site/data/ga4-weekly-*.json 2>/dev/null | head -1
ls -t /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site/data/gsc-weekly-*.json 2>/dev/null | head -1
```

If no files exist, stop and tell the user to run `/ga4-pull` and `/gsc-pull` first. Read both files. Note the report dates.

---

## Analysis Framework

Pull specific numbers from the data. Every recommendation must cite what triggered it.

---

### 1. Organic Traffic Health (GA4)

- What % of sessions are Organic Search?
- How many organic landing pages received more than 1 session?

**Thresholds:**
- Organic > 50% = healthy
- Organic 20–50% = growing
- Organic < 20% = early indexing phase — flag clearly

If homepage is the only organic landing page and service/area pages have zero organic sessions: flag as a crawling lag signal.

---

### 2. Search Visibility (GSC)

- Total clicks, impressions, avg CTR, avg position for 28 days
- Queries with position 5–15 are the quick wins — name them and what page they land on
- Queries with impressions > 10 and 0 clicks: possible title/meta mismatch — name them
- Note which service queries (plumber, drain cleaning, pipe repair, emergency plumber, water heater, boiler, sewer, clogged drain) are getting impressions vs clicks
- Note which Bronx/Westchester geography queries are showing impressions

---

### 3. Page Performance Gaps (GA4)

For top pages by views:
- Bounce rate > 65%: name the page, hypothesize cause, recommend specific fix
- Avg session < 30 seconds: name the page, note likely intent mismatch
- Service page with any traffic but zero CTA clicks: flag it
- /emergency/ page bounce rate > 50%: flag — this page should have high engagement

---

### 4. CTA Conversion (GA4)

- Total call clicks, email clicks (from ctaClicks — tel:/mailto: linkUrl values)
- CTA rate = total CTA clicks ÷ sessions × 100%
- List any top-5 page by sessions with zero CTA clicks

**Benchmarks for a local service site:**
- < 1% = low
- 1–3% = acceptable early stage
- > 3% = good
- Emergency plumbing page: target > 5% (high-intent visitors)

If ctaClicks is empty: flag that GA4 enhanced measurement outbound tracking may not be enabled.

---

### 5. Local Signal (GA4 + GSC)

- Top cities in GA4 — is Bronx / Westchester / NYC metro present?
- GSC countries — is US dominant? Flag significant non-US traffic.
- If Bronx/Westchester traffic is low, note whether the site may be ranking for informational queries with national reach — common for new sites.

---

### 6. Content Gap Signal

Cross-reference GSC top queries against the content gap matrix (CLAUDE.md Section 32). For any service×location query getting impressions that has no job story:
- Name the query
- Name the missing job story (areaSlug + service)
- Flag it as the next content to write

Also cross-reference against the target queries in CLAUDE.md Section 33.

---

## Output Format

**Vinny's Pipe Repair SEO Analysis — [report date]**

**Traffic (GA4):** X sessions · X% organic
**Search (GSC):** X clicks · X impressions · X% CTR · avg position X

---

**Recommendations** (max 5, ordered by impact)

**[N]. [Short title]**
- **Data:** [specific numbers]
- **Change:** [specific page or content element]
- **Impact:** [one sentence]

---

**One positive signal:** something the data shows is working, even if small.

---

Keep recommendations specific. "Improve content" is not a recommendation. "Add a call button above the fold on /services/drain-cleaning/ — it had 23 sessions and 0 CTA clicks" is a recommendation.
