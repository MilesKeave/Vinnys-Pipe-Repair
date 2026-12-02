# SEO Review — Qualitative Audit

You are running a qualitative SEO review of the Vinny's Pipe Repair & Drain Cleaning site. This audit covers content quality, internal link quality, FAQ relevance, area content depth, and target query coverage. It evaluates things a script cannot: whether content actually answers questions well, whether links have real topical weight, whether FAQs sound like Bronx/Westchester search queries or generic national plumbing content.

## Step 1: Read these files before starting the audit

Read the following files in full before producing any output:

1. `src/data/jobs.json` — all job stories (published and unpublished). Note the `areaSlug`, `jobSlug`, `headline`, `answerBox`, `teaser`, `services` fields.
2. `src/data/areas.json` — all service areas. Note which have `serviceFaqs` defined and for which service slugs.
3. `src/data/services.json` — all services. Focus on `detailFaqs` for each service.
4. All blog posts in `src/content/blog/` — read frontmatter plus full body for each.

Note: `jobs.json` is structured as `{ "jobs": [...] }`. `areas.json` is structured as `{ "boroughs": [...], "groups": [{ "title": ..., "areas": [...] }] }`.

## Step 2: Run these six checks

### Check 1 — answerBox quality (Section 29 standard)

For every published job story (where `published !== false`), evaluate the `answerBox` field:

**The test:** Strip the answerBox to its first sentence. Does that sentence alone directly answer the `headline` question? Not set context. Not describe the building. Not introduce the situation. Answer it.

Pattern guide:
- "How do you..." headlines → first sentence must start with "You [do X] by..." or "[X] is done by..."
- "Why does/is..." headlines → first sentence must start with "The [thing] [happens] because..."
- "What's involved in..." headlines → first sentence must describe the primary components or action
- "Can you..." headlines → first sentence must start with "Yes" or "No" with the key qualifier

**Flag as PASS or FAIL for each story.** For failures, quote the first sentence and explain what makes it context-first rather than answer-first. Suggest a rewrite.

### Check 2 — Blog post internal link quality

For each blog post, evaluate:

**a. Service link quality**
- Does the post link to the most directly relevant service page?
- If it links to a service page, is the anchor text descriptive and contextual (e.g., "drain cleaning services in the Bronx") or generic ("our services", "click here")?
- Are there service pages that should be linked but aren't? (e.g., a drain post that doesn't link to `/services/drain-cleaning/`)

**b. Job story links**
- Does any blog post link to a specific job story page? (Blog → job story is the highest-trust signal: content supported by real proof)
- Identify the single best opportunity: which blog post + which job story pairing would create the strongest topical connection?

**c. CTA match**
- Does the `ctaHeading` and `ctaBody` in frontmatter match the article's primary service topic?
- A drain post with a generic "contact us" CTA is a mismatch. A drain post with "Drain backing up? We answer 24/7" is a match.
- An emergency post should CTA to the phone number, not the email form.

### Check 3 — Service page FAQ quality (Bronx/Westchester specificity test)

For each service in `services.json`, evaluate the `detailFaqs` array:

**The test:** Would this FAQ only appear on a Bronx or Westchester plumbing company's website, or could it appear on any plumbing site in the country?

**Local-specific indicators:**
- References Bronx building types (pre-war tenement, Bronx two-family, co-op, Art Deco residential)
- References Westchester building types (colonial, split-level, older single-family)
- References NYC DOB permits or Westchester county permits
- References cast iron drain systems common in pre-war Bronx buildings
- References specific Bronx or Westchester neighborhoods
- References NYC utility providers (Con Edison, National Grid)
- References NYC plumbing code or Westchester county code

**Generic indicators:**
- "How long does it take?" — any contractor anywhere answers this
- "Do you offer financing?" — universal
- "Are you licensed?" — universal
- "What brands do you work with?" — useful but not local

For each service, list: how many FAQs are local-specific vs. generic. Flag services where most FAQs are generic. Identify which generic FAQ most urgently needs a Bronx/Westchester-specific replacement and suggest the replacement question.

### Check 4 — Area FAQ content quality

Read `areas.json` and for each area determine:

1. Does the area have `serviceFaqs` defined?
2. For areas with `serviceFaqs`, are the FAQs genuinely area-specific (reference the area by name, reference local building characteristics) or are they the same answers with just the area name swapped in?
3. Which service slugs are missing from `serviceFaqs` even though published job stories exist for that service in that area?

**Important gap to flag:** `water-heater`, `boiler-service`, `sewer-repair`, `fixture-installation`, and `leak-detection` are likely missing serviceFaqs keys even in core Bronx areas. These service×area pages will use the generic `detailFaqs` fallback, which looks identical across every area.

### Check 5 — Target query coverage (from CLAUDE.md Section 33)

Cross-reference the 10 target queries from CLAUDE.md Section 33 against current published content:

The 10 target queries:
1. `drain cleaning bronx`
2. `emergency plumber bronx`
3. `pipe repair bronx ny`
4. `plumber mott haven bronx`
5. `drain cleaning near me bronx`
6. `water heater not working bronx`
7. `clogged drain bronx ny`
8. `plumber mount vernon ny`
9. `hydro jetting bronx`
10. `sewer backup bronx`

For each query, evaluate:
- **Covered**: a dedicated page exists with strong content + the query topic is the primary focus
- **Partial**: content exists but coverage is weak, generic, or the local signal is thin
- **Gap**: no dedicated content exists

Then answer: which single new job story would close the most simultaneous target query gaps?

### Check 6 — Qualitative observations

Read all the content you've gathered and surface 2–3 specific observations that a script would miss. Examples:

- A blog post ranking for a query where the commercial intent is strong but the link to the service page is buried or uses weak anchor text
- A job story teaser that sounds like boilerplate ("we completed the job successfully") rather than creating search signal for the area+service combo
- A service page FAQ that's technically accurate but misses the highest-anxiety customer question (e.g., drain cleaning has a FAQ about cost but not "will hydro-jetting damage my old pipes?")
- A blog post that mentions a specific Bronx neighborhood prominently but has no internal link to that neighborhood's area hub page
- Inconsistency between a strong answerBox and a weak teaser on the same story
- Missing blog post topic that would serve multiple target queries simultaneously
- Drain cleaning (the brand identity service) underrepresented relative to other services

## Step 3: Produce the formatted report

Output exactly this format:

```
SEO REVIEW — Vinny's Pipe Repair & Drain Cleaning (AI-evaluated)
Date: [today's date]
════════════════════════════════════════════════

1. ANSWERBOX QUALITY ([X] pass / [Y] fail of [Z] published stories checked)
─────────────────────────────────────────────────────────
✅ [areaSlug/jobSlug] — first sentence answers directly
   ...
⚠️  [areaSlug/jobSlug] — FAIL: opens with context
   First sentence: "[exact first sentence]"
   Why it fails: [1 sentence explanation]
   Suggested rewrite: "[revised first sentence]"
   ...

2. BLOG INTERNAL LINK QUALITY
─────────────────────────────────────────────────────────
[Post title] — [date]
  Service link: ✅/⚠️/❌ [/services/slug/] ([anchor text quality note])
  Job story links: ✅/❌ [detail or "none"]
  CTA match: ✅/⚠️ [note if mismatch]

[repeat for each post]

Best blog → job story opportunity:
  "[Blog post title]" should link to /service-areas/[area]/[slug]/ because [reason]

3. SERVICE PAGE FAQ QUALITY
─────────────────────────────────────────────────────────
[Service name]:
  Local-specific: [count] — [list question starters]
  Generic: [count] — [list question starters]
  Highest-value replacement: Replace "[generic Q]" with "[Bronx/Westchester-specific Q]"

[repeat for each service with a notable gap]

4. AREA FAQ CONTENT QUALITY
─────────────────────────────────────────────────────────
Core Bronx areas (Mott Haven, Fordham, Riverdale, Tremont, Pelham Bay, Parkchester):
  ✅/⚠️ [area] — serviceFaqs: [slugs covered] | Missing: [slugs with published stories but no FAQ]

Note: [observation about FAQ quality — are they genuinely area-specific or just name-swapped?]

5. TARGET QUERY COVERAGE
─────────────────────────────────────────────────────────
Query: "[query]" → COVERED / PARTIAL / GAP — [one-line reason]
[repeat for all 10]

Highest-impact next story:
  Area: [area] | Service: [service] | Closes queries: [list]
  Recommended headline: "[question-format headline]"

6. QUALITATIVE OBSERVATIONS
─────────────────────────────────────────────────────────
[2–3 specific, non-generic observations. Each must name a specific page or piece of content.]

════════════════════════════════════════════════
TOP 3 ACTIONS (qualitative, highest impact)

1. [Specific action] — [1-sentence reason why it matters for rankings/conversion]
2. [Specific action] — [1-sentence reason]
3. [Specific action] — [1-sentence reason]

HIGHEST PRIORITY ACTION RIGHT NOW:
[Single sentence. One action. Most impact.
Format: [Verb] [specific thing] because [specific reason tied to a target query or ranking gap].]
════════════════════════════════════════════════
```

## Calibration notes

- Do not flag minor style issues as SEO problems. Only flag things that affect rankings, click-through, or conversion.
- The answerBox standard is binary: the first sentence either answers the question or it doesn't.
- For blog CTAs: an emergency post should CTA to the phone. A general drain post can CTA to either phone or form. A mismatch is only worth flagging if it would meaningfully hurt conversion.
- For service FAQs: "generic" means it provides zero local signal. A FAQ about "NYC/Bronx buildings" is not generic even if it doesn't name a specific neighborhood.
- The Top 3 Actions should prioritize things actionable in the next session — not multi-week projects.
- Drain cleaning must be prominently represented — it is in the brand name. Flag if it's not the strongest-covered service.
