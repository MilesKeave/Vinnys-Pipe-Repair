# Content Fact-Check & Source Audit

Scans all Vinny's Pipe Repair site content for factual claims, verifies each against authoritative sources, and produces a sourced report. Purpose: ensure technical and regulatory claims are accurate and credible for a licensed NYC plumbing contractor.

---

## What this checks

- **Blog posts** — all posts in `src/content/blog/`
- **Job story answerBoxes** — the first-sentence fields in `src/data/jobs.json`
- **Service descriptions** — lede and detail items in `src/data/services.json`

### Claim categories (priority order)

1. **Regulatory / legal** — NYC DOB permit requirements, NYC plumbing code, Westchester county permit requirements, NYC gas piping rules, NYC licensing requirements. These must be accurate — a homeowner acting on wrong regulatory information is a real risk.
2. **Technical / mechanical specs** — pipe material compatibility (cast iron, galvanized, ABS, copper), water pressure ratings, water temperature thresholds (120°F for legionella risk, 140°F for scalding), pipe sizing rules, hydro-jet PSI claims, drain snake vs hydro-jet distinctions.
3. **Safety claims** — "safe to operate with X condition," gas leak safety guidance, CO risk thresholds, frozen pipe claims. These must be accurate — wrong safety guidance is a liability.
4. **Statistical / quantitative** — cost ranges, pipe lifespan figures ("galvanized pipes last 40–70 years"), drain cleaning intervals, water heater lifespans. Flag any specific numbers that could be challenged.
5. **Local / building-specific** — claims about Bronx pre-war building types, Westchester housing stock, NYC co-op plumbing rules, cast iron drain systems in pre-1960 buildings. Verify these are accurate for NYC/Westchester specifically.

---

## Step 1 — Read all content

Read every file in:
- `src/content/blog/`
- `src/data/jobs.json` (answerBox fields for published entries)
- `src/data/services.json` (detailFaqs and lede fields)

For each, extract every sentence that makes a factual claim in the categories above. Record:
- File path / data key and location
- The exact claim text
- Whether a source link already exists

---

## Step 2 — Evaluate each claim

**PASS** — claim is accurate. Source present if needed, or first-hand trade knowledge (no citation needed per CLAUDE.md).

**WARN — unsourced regulatory/technical claim** — a specific regulatory requirement or technical spec stated without a source link.

**WARN — unverifiable claim** — specific enough to be challenged but not sourced and not verifiable from standard authoritative sources.

**FAIL — inaccurate claim** — conflicts with authoritative sources (wrong code requirement, outdated spec, incorrect threshold).

**FAIL — fabricated citation** — "studies show" or vague authority reference without a link. Never acceptable.

---

## Step 3 — Authoritative sources for Vinny's content

- **NYC DOB:** https://www.nyc.gov/site/buildings (permits, plumbing permits, work types requiring a licensed plumber)
- **NYC Plumbing Code:** NYC Admin Code Title 28, Chapter 1 (available through nyc.gov/buildings)
- **NYS licensing:** https://dos.ny.gov (Master Plumber license required for NYC work over threshold)
- **Westchester County permits:** Westchester County Department of Planning — building permits, plumbing inspections
- **Con Edison / National Grid:** For gas line and service requirements in NYC
- **EPA WaterSense:** For water heater efficiency claims
- **OSHA:** For safe working temperature and CO thresholds
- **IAPMO / ICC plumbing standards:** For pipe sizing, drain slope, and venting requirements
- **Cast iron pipe lifespan:** Reference Plumbing Manufacturers International or similar trade sources

---

## Step 4 — Output the report

### Summary

```
FACT-CHECK AUDIT — Vinny's Pipe Repair & Drain Cleaning
Files scanned: N (N blog, N service data, N job story answerBoxes)
Claims checked: N
PASS: N
WARN (unsourced): N
WARN (unverifiable): N
FAIL (inaccurate): N
FAIL (fabricated citation): N
```

### FAIL entries (fix before publish/deploy)

**`[file path or data key]`**
Claim: `"[exact claim text]"`
Issue: [inaccurate / fabricated citation — specific explanation]
Fix: `"[corrected claim text]"` — source: [URL]

### WARN entries (add source)

**`[file path or data key]`**
Claim: `"[exact claim text]"`
Missing: inline link
Source: [correct URL to use]
Inline link text: `"[the words to hyperlink]"`

### PASS entries

List slugs only — no detail needed.

---

## When to run

- Before publishing any new blog post making regulatory or technical claims
- After any update to NYC DOB requirements or Westchester county rules
- Quarterly review of all existing content
- After a batch of new job stories (verify answerBox technical claims)
