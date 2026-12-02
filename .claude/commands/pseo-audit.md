# Thin Content & pSEO Audit

Runs the pSEO audit tool then delivers a full analysis: what's at risk, what's healthy, and exact actions to take this week.

**Checks:** thin content · answer-first quality · missing service links · job story coverage · publish queue

---

## Step 1 — Run the audit

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site && node scripts/pseo-audit.js --json 2>&1
```

If it fails, stop and report the exact error.

---

## Step 2 — Read the report

```bash
ls -t /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site/data/audit-reports/pseo-audit-*.json | head -1
```

Read the full file. Note:
- Content health score and risk level
- All CRITICAL issues (read every one)
- All HIGH issues
- Queue count (unpublished posts ready to publish)

---

## Step 3 — Deliver the analysis

### Score & Risk Level

State the score and risk level. In one sentence explain what it means right now.

### Critical Issues (if any)

For each: the file, the problem in plain English, the exact fix. One paragraph max per issue.

### High Issues

List the top 5. Group by type where possible.

### Job Story Coverage

State how many of the core content slots (services × core Bronx areas: Mott Haven, Fordham, Riverdale, Tremont, Pelham Bay, Parkchester) have published job stories. Name the top 4 gaps from the content gap matrix in CLAUDE.md Section 32.

**Priority gap check:** Drain cleaning is in Vinny's brand name. Flag immediately if any core Bronx area has zero drain cleaning stories.

### This Week's Actions

Exactly 3–5 specific actions ordered by impact:
1. [Action] — [why it matters]
2. ...

Every action must reference a specific file or gap. No generic advice.

### Queue Status

How many posts are queued with `published: false`. List them. Recommend which to publish first based on the priority order in CLAUDE.md Section 32.

---

## Formatting rules

- Lead with the score
- Use exact file paths from the report
- Never say "consider" — every recommendation is a direct instruction
- If risk is CRITICAL or HIGH, say so clearly at the top
- Keep the entire response under 600 words unless there are more than 5 critical issues

---

## Cadence

Run every Friday before the weekly review. Compare to last week's report in `data/audit-reports/` and note changes in score, critical/high issue count, and queue size.
