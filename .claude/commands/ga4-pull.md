# GA4 Weekly Pull

Pull this week's analytics from Google Analytics 4 and present a clean SEO-focused summary.

**Property:** TODO — add GA4 property ID once confirmed (format: 123456789)

## Run the pull

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site && node --env-file=.env.local scripts/ga4-pull.js 2>&1
```

If it fails without `--env-file`, try:
```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site && node scripts/ga4-pull.js 2>&1
```

Check `GOOGLE_CLIENT_EMAIL` and `GOOGLE_PRIVATE_KEY` are in the local env.

## Present the results

Read the output file (`data/ga4-weekly-YYYY-MM-DD.json`) and present a clean, plain-English weekly report. No raw JSON.

---

### Weekly Traffic Summary
- Total sessions, unique users, new users this week
- Avg session duration (format as minutes:seconds)
- Engagement rate %
- Bounce rate %

### Organic Traffic
- Sessions from Organic Search and % of total (from trafficChannels)
- Top 5 organic landing pages: page path + sessions + engagement rate
- Flag: if organic is under 30% of total, note the site may still be in early indexing

### Top 5 Pages This Week
Table: Page | Views | Users | Avg Time | Bounce Rate
- Highlight any service × area pages that appear — these are the money pages
- Highlight the /emergency/ page — any traffic here is high intent
- Flag any pages with bounce rate > 70%

### CTA Performance
- Total call clicks + email clicks (from ctaClicks — look for tel:/mailto: linkUrl values)
- Which pages generated CTA clicks
- CTA click rate = total CTA clicks ÷ total sessions × 100 as a %
- List any top-5 pages with zero CTA clicks (missed conversion)
- If ctaClicks is empty or all zeros, flag: enhanced measurement link click tracking may not be enabled in GA4 → Data Streams → Enhanced Measurement → Outbound clicks

### Who's Visiting
- New vs returning split (% new)
- Device split: mobile % vs desktop %
- Top 3 cities — confirm Bronx / Westchester / NYC metro traffic is dominant
- Flag if significant traffic comes from outside the New York metro area (indicates informational rankings without local intent)

### Anomalies
- Any day with a spike or drop vs the rest of the week
- Pages with very low time on page (< 30 seconds)
- If total users < 50 for the week, note early indexing phase

---

End with:
> Run `/seo-weekly-analysis` to get specific SEO recommendations based on this data.
