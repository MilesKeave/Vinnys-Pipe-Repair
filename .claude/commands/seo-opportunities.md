---
description: Scan for internal linking gaps and content opportunities
---

# SEO Opportunities Scanner

Runs the mechanical SEO gap scan against the current Vinny's Pipe Repair site state.

## Usage

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site && node scripts/seo-opportunities.js 2>&1
```

After running, interpret the output:
- Group WARNs by type
- Identify the single highest-priority action
- Cross-reference with the content gap matrix in CLAUDE.md Section 32
- Suggest the specific next story to write based on the gaps found

**Key questions to answer from the output:**
1. Which Bronx neighborhoods have zero job stories?
2. Which services have zero coverage anywhere on the site?
3. Which area pages are orphaned (not linked from the area hub)?
4. Which blog posts are missing service page links?
5. Is drain cleaning (the brand identity service) represented in the core Bronx areas?
