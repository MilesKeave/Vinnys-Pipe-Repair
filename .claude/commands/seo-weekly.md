# SEO Weekly — Unified Analytics + Recommendations

Pulls fresh data from GSC and GA4, cross-references all three sources (GSC + GA4 + GBP), and produces a unified attribution report plus prioritized SEO recommendations.

---

## Step 1 — Ask for GBP calls (one question only)

Ask the user: "How many GBP calls this period? (Check GBP → Performance → Calls — or say 0 to skip.)"

Store the number as GBP_CALLS. If they say skip or unknown, use 0.

---

## Step 2 — Refresh all data sources

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site
node --env-file=.env.local scripts/gsc-pull.js 2>&1
node --env-file=.env.local scripts/ga4-pull.js 2>&1
```

If either fails with missing env vars, note which source is unavailable and continue with what's available. Do not block on a single source failure.

---

## Step 3 — Run unified cross-reference

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site
node scripts/unified-analytics.js --gbp-calls=GBP_CALLS 2>&1
```

Read the full output.

---

## Step 4 — Present the unified report

Structure your response as follows. Pull every number from the actual data — no estimates.

### Calls & Conversions (what we know)

For each GA4 conversion event (call, lead, email, form, text):
- Which page it fired on
- The top 1–2 most likely search queries that led there (with confidence level from the script)
- Plain-English interpretation: "Someone searched [X], landed on [page], called Vinny."

For GBP calls:
- State the count and be clear: "These came directly from Maps — we can't tie them to a specific query."
- Name the most likely search context based on GSC query patterns that week.

### Search Visibility (GSC — 28 days)

- Total clicks: branded vs non-branded breakdown
- Impressions trajectory: growing, flat, or dropping vs prior period
- Avg position overall
- Top 5 pages by clicks with their positions

### Near-Ranking Opportunities (act on these first)

Queries with impressions ≥ 5, position ≤ 15, zero clicks. These are the fastest wins.

For each: query | impressions | position | which page is ranking | what the fix is (title/meta/content)

### Traffic Quality

- Mobile vs desktop split
- Top cities (confirm Bronx/Westchester-dominated)
- New vs returning users
- Engagement rate and avg session duration

---

## Step 5 — SEO Recommendations (exactly 5, ranked by impact)

Produce exactly 5 recommendations. Each must:
- Cite a specific number from the data
- Name the exact page, query, or file to act on
- State what to change and why in plain English
- Be actionable this week

**Do NOT suggest:**
- Generic advice ("write more content", "get more backlinks")
- Things already done this session
- Actions that require data you don't have
- More than 5 items

**Source recommendations from:**
1. Near-ranking queries (impressions + position ≤ 15, zero clicks → title/meta fix)
2. High-impression pages with low CTR (title not compelling enough)
3. GA4 pages with conversions but no GSC query coverage (orphan traffic — fix internal links)
4. Content gaps from CLAUDE.md Section 32 matrix matched against GSC query data
5. GBP opportunities (posts, category, missing content that Bronx/Westchester searchers are looking for)

**Format for each recommendation:**
```
[N]. [SHORT TITLE] — [IMPACT: HIGH / MED / LOW]
Data: [exact number that triggered this]
Action: [specific thing to do — page name, element, copy change]
Why: [one sentence on expected SEO outcome]
```

---

## Step 6 — Flag anomalies

After recommendations, check for and flag any of these:
- Impression drop > 30% week over week → possible de-indexing or algorithm update
- Query that was clicking last period but is now 0 → may have dropped off page 1
- Page with ≥ 50 impressions and 0 clicks for 2+ weeks → title/meta is failing
- GBP calls > website calls → GBP doing heavy lifting; site may be losing potential leads
- Non-Bronx/Westchester geography > 20% of sessions → possible bot traffic or nationally-ranking informational content

---

## Step 7 — One positive signal

End with one thing the data shows is working, even if small. Specific numbers only — no vague encouragement.

---

## When to run this skill

- Every Monday before planning the week's content
- After publishing a new blog post or job story (wait 3–5 days for data to settle)
- After a batch of GBP posts go live (check if impressions moved)
- When the user asks "how's the SEO" or "what should we do next"
- After any major site change (new page layer, template change, URL changes)
