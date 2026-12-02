# GSC Weekly Pull

Pull this week's Search Console data and present a clean SEO-focused summary.

**Property:** https://vinnyspiperepairdraincleaning.com/

## Run the pull

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site && node --env-file=.env.local scripts/gsc-pull.js 2>&1
```

If it fails without `--env-file`, try:
```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site && node scripts/gsc-pull.js 2>&1
```

Check `GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY`, and `GSC_SITE_URL` are in the local env.

## Read the output

```bash
ls -t /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site/data/gsc-weekly-*.json | head -1
```

Read that file and present a clean plain-English report. No raw JSON.

---

### Search Visibility (28 days)
- Total clicks, impressions, avg CTR %, avg position
- Flag: if avg position > 20, the site is not yet ranking — likely still in early indexing
- Flag: if total clicks < 50 for 28 days, organic is near-zero — note this is normal for a newer site

### Top 10 Queries (28 days)
Table: Query | Clicks | Impressions | CTR% | Avg Position
- Highlight any branded queries (containing "vinny" or "vinny's pipe repair") — trust signals, not growth
- Highlight non-branded service queries: plumber, drain cleaning, pipe repair, emergency plumber, water heater, boiler, sewer, clogged drain
- Highlight geography queries: bronx, mott haven, fordham, riverdale, mount vernon, westchester, yonkers
- Flag any query with impressions > 20 but CTR < 2% — possible title/meta mismatch
- Flag any query ranking 5–15 (position 5.0–15.0) — closest to page 1, prioritize these

### Top Pages (28 days)
Table: Page | Clicks | Impressions | CTR% | Avg Position
- Note which page type each is (homepage, service page, blog post, service×area, job story)
- Flag any service page ranking below position 20 — H1/meta may need work
- Flag any blog post with impressions > 50 — it's getting traction
- Flag any area page with impressions (Bronx area rankings are the core goal)

### 7-Day vs 28-Day Query Movement
Compare top queries over 7 days vs 28 days:
- Queries appearing in the 7-day list but not 28-day: emerging rankings (new pages indexed)
- Queries in 28-day with position improving toward page 1: highlight these

### Device & Geography
- Mobile vs desktop split (clicks + position)
- Top countries — flag if significant non-US traffic appears
- Bronx / Westchester / NYC traffic share — confirm Bronx is dominant

### Anomalies
- Any week with a sharp click or impression drop — possible de-indexing
- Any query with high impressions but zero clicks — likely a featured snippet taking the click

---

End with:
> Run `/seo-weekly` for a combined GA4 + GSC report with prioritized recommendations.
