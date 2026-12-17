## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles](https://docs.astro.build/en/guides/styling/)

> **SYNC RULE:** If an `AGENTS.md` exists, it must have contents identical to this file. Edit both together.

> **CONFLICT RULE:** If a request conflicts with anything in this file, say so before implementing. Do not quietly comply, and do not quietly refuse.

---

# CLAUDE.md — Vinny's Pipe Repair & Drain Cleaning (vinnyspiperepairdraincleaning.com)

## System Brain — High-Level Awareness

This project is managed by the SEO Managed Websites orchestration system:
`/Users/mileskeaveny/SEOManagedWebsites/`

Before making structural changes to this project, ask:
1. **Does this change affect the root brain?** Adding or removing skills, changing data schemas,
   modifying the content pipeline — these may need to be replicated across other projects or
   reflected in the root `CLAUDE.md`.
2. **Does this change break the orchestrator?** Root skills read `_control/queue.json` and
   the data files listed there. If you change file paths, schema field names, or array structure
   in `src/data/`, update `_control/queue.json` to match.
3. **Is this a system-level decision or a project-level decision?** If a client asks to change
   how job stories work, or add a new content type, consider whether it should become a standard
   across all five projects. Consult `/Users/mileskeaveny/SEOManagedWebsites/CLAUDE.md` first.

The brain reads: `_control/queue.json`, `src/data/jobs.json`, `src/data/gbp-posts.json`,
`src/data/blog-queue.json`. Do not rename or restructure these without updating `_control/queue.json`.

## Mission

Build **Vinny's Pipe Repair & Drain Cleaning** as the dominant local plumbing and drain service business in the Bronx and Westchester County through organic search, local search, AI-search visibility, and conversions.

**The business goal is revenue.** Revenue comes from phone calls and form submissions from high-intent local searches. High-intent searches are captured through content, authority, job stories, and GBP activity. Everything in this file exists to serve that goal.

Vinny's Pipe Repair is a plumbing and drain service business. The site is built with Astro and must default to static, crawlable HTML.

**SEO cannot be guaranteed.** This file establishes the strongest controllable SEO implementation and prevents common technical, content, and local-SEO failures. Rankings also depend on competition, relevance, distance, prominence, links, reviews, search behavior, and factors outside the website.

**Three-month target:** 3× client volume from Google organic and local search alone.

When making any change, protect these priorities:

1. Crawlability and indexability
2. Search intent and useful content
3. Clear service/location architecture
4. Internal linking
5. Local entity consistency
6. Technical performance
7. Structured data
8. Conversion
9. Long-term maintainability

Do not implement SEO tactics that conflict with useful content or Google's current guidance.

---

# SECTION 0 — AGENT ONBOARDING PROTOCOL

When a fresh agent opens this file on a new project session, do the following before writing any code:

1. Read this entire file
2. Check Section 36 (Rolling Todo List) for the current top priority
3. Check Section 32 (Content Gap Tracker) for the highest-priority empty cell
4. Surface the top priority proactively — do not wait for the user to ask

Do not start building with placeholder NAP data, invented services, or assumed locations. Every fact in Section 1 must be verified before it appears on the site.

---

# SECTION 1 — CLIENT BRIEF

```
BUSINESS NAME:        Vinny's Pipe Repair & Drain Cleaning
CANONICAL URL:        https://vinnyspiperepairdraincleaning.com
PHONE:                (646) 938-4496  →  tel:+16469384496
EMAIL:                TODO — confirm business email
ADDRESS:              TODO — confirm if physical address (home-based vs. commercial)
CITY / NEIGHBORHOOD:  Bronx, NY (TODO — confirm primary Bronx neighborhood)
STATE / ZIP:          NY (TODO — confirm zip for schema geo coordinates)
GEO COORDINATES:      TODO — confirm lat/lng from confirmed address
SERVICE AREA:         Bronx, Westchester County (Mount Vernon, New Rochelle, Yonkers,
                      Tarrytown, Pleasantville, Hawthorne, White Plains),
                      Queens (College Point, Whitestone, Bayside — northeast Queens only,
                      see Section 11 for Queen boundaries)
PRIMARY MARKET:       Bronx (all neighborhoods) + Westchester County
HOURS:                24/7 emergency available (TODO — confirm regular business hours)
LICENSE NUMBER(S):    TODO — confirm NYC plumbing license number (required)
CERTIFICATIONS:       TODO — confirm any manufacturer certifications
FOUNDED:              10+ years in business (TODO — confirm exact year)
OWNER NAME:           Vinny [LAST NAME TODO — confirm]
TEAM MEMBERS:         TODO — confirm any named staff
PRIMARY SERVICES:     Drain cleaning (hydro-jet / power-jet / snake),
                      Sewer cleaning and repair,
                      Pipe repair and replacement,
                      Leak detection and repair,
                      Emergency plumbing (24/7),
                      Fixture installation (faucets, toilets, garbage disposals, dishwashers),
                      Water heater repair and installation,
                      Boiler service (repair and installation),
                      Clogged drain clearing,
                      Bathroom and kitchen plumbing
EMERGENCY SERVICE:    Yes — 24/7
GBP URL:              TODO — get direct GBP link
SOCIAL PROFILES:      TODO — confirm
TYPICAL CUSTOMER:     Residential and commercial
BUILDING TYPES:       Pre-war brick, co-op, condo, two-family, multi-family,
                      Bronx tenement, Westchester single-family, commercial
DESIGN DIRECTION:     Industrial Bronx — dark charcoal (#1a1a1a), safety orange/red accent (#e84c14),
                      white text. Rugged and trustworthy. NOTHING like WePipe visually.
                      See Section 5 for full design spec.
LOGO:                 TODO — provide logo file
```

**Do not proceed until all required fields above marked TODO are filled.**
Required minimum: canonical URL, phone, city, service area, primary services, license number.

---

# SECTION 2 — NETWORK CONTEXT (READ FIRST)

Vinny's Pipe Repair is part of a two-site local SEO network managed under SEOManagedWebsites. The other active plumbing site is:

**WePipe LLC** (`wepipellc.com`) — Brooklyn & Queens
- Primary areas: Ridgewood, Bushwick, Maspeth, Glendale, Middle Village, East Williamsburg
- Primary services: Boilers, HVAC/mechanical, gas piping, hydronic heating, plumbing
- Operated under: `/Users/mileskeaveny/SEOManagedWebsites/WePipe/wepipe-site/`

**The two sites must not cannibalize each other.** Full separation strategy is in Section 11. Never build Vinny content that directly overlaps with WePipe's geographic or topical territory without following the cross-linking rules in Section 11.

The overarching goal of the network: own the NYC metro plumbing SERPs via two distinct, authoritative voices — Vinny dominates the Bronx + Westchester, WePipe dominates Brooklyn + Queens. Together they form a local authority network.

---

# SECTION 3 — TECH STACK

- **Framework:** Astro (latest stable), `output: 'static'`
- **Integrations:** `@astrojs/sitemap`
- **Fonts:** Barlow Condensed (headings/CTAs, weight 600–700), Inter or Source Sans 3 (body, weight 400–500) — DISTINCT from WePipe which uses Archivo + IBM Plex Sans
- **CSS:** Hand-written. Global utility classes in `Base.astro` using `<style is:global>`. No Tailwind, no Bootstrap. Never define utility classes in page-level `<style>` blocks — they will not apply.
- **JavaScript:** Zero for content. No `client:*` directives. No JS-generated schema or nav. The only allowed JS is vanilla, deferred, for genuine interactivity that cannot be HTML/CSS.
- **Forms:** Native HTML POST. No JS-dependent form submission.
- **Accordions:** Native `<details>/<summary>`. No JS accordions.
- **Hosting:** Vercel. DNS: A record `@` → `76.76.21.21`, CNAME `www` → `cname.vercel-dns.com`.

Before adding JavaScript, ask:

> Can this be implemented with static HTML/CSS without reducing the user experience?

If yes, prefer the static implementation. Never use JavaScript to render navigation, schema, headings, service descriptions, FAQs, or CTAs.

---

# SECTION 4 — VISUAL DESIGN DIRECTION

Vinny's site must be visually distinct from WePipe. Same underlying Astro architecture, completely different face. The goal: nobody looking at both sites should immediately think "same system."

## Design Tokens (Vinny's exclusive palette)

```
--color-bg:         #111111          /* Near-black base */
--color-bg-alt:     #1a1a1a          /* Section alternates */
--color-bg-card:    #222222          /* Cards, panels */
--color-accent:     #e84c14          /* Safety orange-red — primary CTA, links, highlights */
--color-accent-dark:#c43a0f          /* Hover state */
--color-text:       #f5f5f5          /* Primary text on dark bg */
--color-text-muted: #a0a0a0          /* Secondary text */
--color-border:     #333333          /* Card borders */
--color-cta-bg:     #e84c14          /* Call button background */
--color-cta-text:   #ffffff          /* Call button text */

--font-heading:     'Barlow Condensed', sans-serif    /* weight 600, uppercase for major headings */
--font-body:        'Inter', 'Source Sans 3', sans-serif  /* weight 400–500 */
--font-mono:        'JetBrains Mono', monospace       /* tags, badges, eyebrows */
```

**WePipe uses:** Archivo + IBM Plex Sans, navy/teal/amber on warm off-white `#f8f5f0`
**Vinny must use:** Barlow Condensed + Inter, charcoal/orange-red on near-black

## Component Style Differences from WePipe

| Element | WePipe | Vinny's |
|---------|--------|---------|
| Background | Warm off-white (#f8f5f0) | Near-black (#111111) |
| Primary accent | Teal | Orange-red (#e84c14) |
| Nav | Light nav, dark text | Dark nav, white text, orange CTAs |
| Hero | Light section | Full-bleed dark photo, white text overlay |
| Cards | Light with borders | Dark cards with orange accent lines |
| CTA buttons | Rounded amber | Square-ish, orange-red, uppercase Barlow |
| Badge/pills | WePipe-style light | Dark pills with orange text |

---

# SECTION 5 — DATA FILE ARCHITECTURE

This site uses a JSON-driven data layer as the single source of truth for all content. Never duplicate data across templates.

```
src/data/
  business.json          — canonical NAP, hours, license, founder, service area
  services.json          — all services: name, slug, blurb, lede, items, steps, FAQs
  areas.json             — all service areas: name, slug, region, driveTime, nearby[]
  faqs.json              — sitewide FAQ groups
  jobs.json              — all job story entries (see Section 9)
  blog-queue.json        — blog post staging/publish control
  gbp-posts.json         — GBP post queue (editorial calendar)
  gbp-service-posts.json — service-specific GBP posts
  neighborhood-context.json — local anchors, building types, local context per area
```

**Rules:**
- NAP (name, address, phone) lives only in `business.json`. Never hardcode it in templates.
- Adding a new service area = add one entry to `areas.json`. Area page generates automatically.
- Adding a new service = add one entry to `services.json`. Service page generates automatically.
- All schema, titles, descriptions, and breadcrumbs pull from these files dynamically.

## business.json — seed values (verify all with client before launch)

```json
{
  "name": "Vinny's Pipe Repair & Drain Cleaning",
  "url": "https://vinnyspiperepairdraincleaning.com",
  "phone": "+16469384496",
  "phoneDisplay": "(646) 938-4496",
  "email": "TODO",
  "address": {
    "street": "TODO",
    "city": "TODO",
    "borough": "Bronx",
    "state": "NY",
    "zip": "TODO"
  },
  "geo": { "lat": "TODO", "lng": "TODO" },
  "hours": "TODO",
  "emergency": "24/7 emergency available",
  "founder": {
    "name": "Vinny Laca",
    "title": "Owner & Founder",
    "yearsExperience": 10,
    "id": "https://vinnyspiperepairdraincleaning.com/about#vinny-laca"
  },
  "license": "TODO — NYC plumbing license number",
  "gbp": "TODO",
  "serviceArea": ["Bronx", "Westchester County", "Mount Vernon", "New Rochelle",
                  "Yonkers", "Tarrytown", "Pleasantville", "Hawthorne",
                  "White Plains", "Queens"],
  "primaryMarket": "Bronx"
}
```

**NAP must be byte-identical everywhere it appears:** header, footer, contact page, schema.

---

# SECTION 6 — PAGE ARCHITECTURE

The site has six levels of content page, each generated from the data layer:

```
/                                        — Homepage (entity establishment)
/services/                               — Service hub
/services/[slug]                         — Individual service pages (from services.json)
/service-areas/                          — Area hub
/service-areas/[slug]                    — Individual area pages (from areas.json)
/service-areas/[area]/[service-slug]     — Service × area pages (auto-generated when job stories exist)
/service-areas/[area]/[job-slug]         — Job story pages (from jobs.json)
/about                                   — Vinny, credentials, trust, founder story
/contact                                 — NAP, form, hours
/emergency                               — 24/7 emergency landing page (high CTA priority)
/faq                                     — Full FAQ accordion
/blog/[slug]                             — Blog posts (Astro content collections)
```

**CRITICAL:** Both `/service-areas/[area]/[service-slug]` and `/service-areas/[area]/[job-slug]` are served by the SAME template: `src/pages/service-areas/[area]/[slug].astro`. The `type` prop (`'job'` or `'service'`) controls which template renders.

Service × area pages are auto-generated: when a job story is published in `jobs.json`, the service × area page for that job's primary service in that area automatically exists. No config required. Unpublish the job story → the service × area page disappears from the build if that was the only story for that service in that area.

---

# SECTION 7 — SERVICE DEFINITIONS

Vinny's primary services. These define `services.json` entries and all service pages.

## Core Services (build these first)

| Slug | Display Name | Search Intent |
|------|-------------|---------------|
| `drain-cleaning` | Drain Cleaning | Clogged drain, hydro-jet, slow drain, power-jet |
| `sewer-repair` | Sewer Cleaning & Repair | Sewer backup, main line blockage, sewer replacement |
| `pipe-repair` | Pipe Repair & Replacement | Leaking pipe, burst pipe, galvanized replacement, copper |
| `emergency-plumbing` | Emergency Plumber (24/7) | Emergency plumber near me, pipe burst, flooding |
| `water-heater` | Water Heater Repair & Installation | No hot water, water heater not working, replacement |
| `leak-detection` | Leak Detection & Repair | Hidden leak, water leak, leak under floor |
| `boiler-service` | Boiler Repair & Installation | No heat, boiler not working, boiler installation |
| `fixture-installation` | Fixture Installation | Toilet, faucet, garbage disposal, dishwasher install |

## Secondary Services (add after core are live)

| Slug | Display Name |
|------|-------------|
| `bathroom-plumbing` | Bathroom Plumbing |
| `kitchen-plumbing` | Kitchen Plumbing |
| `commercial-plumbing` | Commercial Plumbing |
| `hydro-jetting` | Hydro-Jetting |
| `sewer-inspection` | Sewer Camera Inspection |

## Service Naming Standards

Drain cleaning is in Vinny's brand name. It must be prominently featured:
- Homepage H1 must reference drains/pipes explicitly
- `/services/drain-cleaning/` must be the first or second most linked service page
- Every area page must link to drain cleaning for that area
- GBP primary category: **Plumber** (secondary: Drain Service, Emergency Plumber)

---

# SECTION 8 — SITE ARCHITECTURE

```text
/
├── services/
│   ├── drain-cleaning/
│   ├── sewer-repair/
│   ├── pipe-repair/
│   ├── emergency-plumbing/
│   ├── water-heater/
│   ├── leak-detection/
│   ├── boiler-service/
│   ├── fixture-installation/
│   └── [secondary services]
│
├── service-areas/
│   ├── bronx/                    ← hub page for Bronx
│   ├── [bronx-neighborhood]/     ← Mott Haven, South Bronx, Fordham, Riverdale, etc.
│   ├── westchester/              ← hub page for Westchester
│   ├── mount-vernon/
│   ├── new-rochelle/
│   ├── yonkers/
│   ├── tarrytown/
│   └── [neighborhood]/[service-slug] or [job-slug]
│
├── about/
├── contact/
├── emergency/
├── faq/
└── blog/
```

Only create service × location pages where:
- Vinny genuinely serves that location
- There is meaningful search volume
- The page will contain location-specific, non-generic content
- It will not be a near-duplicate of another page

---

# SECTION 9 — JOB STORY ARCHITECTURE (jobs.json)

The job story system is the core content engine and the most direct path to map pack rankings. Each entry in `jobs.json` represents one real completed job and generates one indexed page at `/service-areas/[area]/[job]`.

## Schema for each job entry

```json
{
  "areaSlug": "mott-haven",
  "jobSlug": "cast-iron-drain-replacement-bronx",
  "published": true,
  "photo": "/images/mott-haven-drain-cleaning-cast-iron.jpg",
  "photoAlt": "Vinny replacing deteriorated cast iron drain pipe in Mott Haven Bronx apartment",
  "tag": "MOTT HAVEN",
  "title": "Short job title — sub-detail",
  "teaser": "2-3 sentences shown on the area page. Specific, local, concrete.",
  "headline": "Question-format H1 — keyword + area + service intent",
  "answerBox": "40-70 word direct answer. Self-contained, AI-citable, factually supportable.",
  "problem": "2-4 sentences. What was the customer's problem. Building type, local context.",
  "solution": "3-5 sentences. What Vinny did. Technical, specific, pipe size, method.",
  "services": ["drain-cleaning"],
  "metaTitle": "Drain Cleaning in Mott Haven, Bronx | Vinny's Pipe Repair",
  "metaDescription": "One sentence with service + location + key differentiator."
}
```

`"published": true` — page builds and appears on the area listing.
`"published": false` — written and ready but does not build. Flip to roll out.

This enables a content rollout queue: write all stories now, publish 2 per week. The JSON is the editorial calendar.

## Writing standards for job stories

- **answerBox**: The first sentence MUST directly answer the headline question. Standalone — readable without the rest of the page. This is the AI-citation target. See Section 29 for the first-sentence standard.
- **problem**: Mention the building type (pre-war brick, Bronx tenement, Westchester colonial, co-op, etc.) and specific neighborhood context. This is what makes it local and not generic.
- **solution**: Be technically specific. Name the pipe material (cast iron, galvanized, ABS), the drain size, the method (snake, hydro-jet, rooter, pipe liner). Vague solutions have no trust value.
- **headline**: Format as a genuine customer question. "How do you clear a main line blockage in a Mott Haven two-family?" not "Drain Cleaning Mott Haven."
- **photo**: Real job photo. One photo per story. Do not reuse the same photo across multiple stories.

## Job story content strategy

- Prioritize Bronx neighborhoods closest to Vinny's address first. Depth before breadth.
- Target 2-3 stories per core Bronx area before expanding to Westchester.
- Each story in a given area should cover a different primary service (drains, pipe repair, water heaters, emergency, boilers, fixtures). Service diversity per area matters.
- A real job photo is required before writing the story. Do not fabricate or illustrate with stock.

---

# SECTION 10 — PHOTO → STORY → PUBLISH WORKFLOW

This is the content production loop that runs after launch.

```
1. Receive job photo(s) from Vinny
2. Interpret photo: type of work, residential/commercial, materials visible, building type
3. Identify if multiple photos are from the same job — if so, use one photo per story
4. Assign to area: prioritize core Bronx areas with service gaps first
5. Write job entry in jobs.json (published: true if ready to go live now)
6. Copy photo to public/images/ with SEO filename: [area]-[service]-[detail].jpg
7. Run astro build to verify clean build
8. GBP post same day or next day: photo + 2 sentences + link to job story page
```

**SEO filename pattern:** `mott-haven-drain-cleaning-cast-iron-two-family.jpg` — area, service, material/detail, building type. Never generic filenames like `IMG_1234.jpg`.

---

# SECTION 11 — GEOGRAPHIC STRATEGY & NETWORK BOUNDARIES

## Primary Territory — Bronx (own this first)

Bronx is Vinny's map pack territory. All content, GBP signals, and job stories should prioritize Bronx first. Build depth (2–3 stories per neighborhood) before expanding.

**Bronx neighborhoods to build (priority order):**

| Neighborhood | Slug | Priority | Notes |
|---|---|---|---|
| South Bronx / Mott Haven | `mott-haven` | 1 | Highest density, dense housing |
| Fordham | `fordham` | 2 | Commercial + residential mix |
| Riverdale | `riverdale` | 3 | Higher-income, single-family |
| Tremont / East Tremont | `tremont` | 4 | Dense residential |
| Pelham Bay | `pelham-bay` | 5 | Mix of building types |
| Parkchester | `parkchester` | 6 | High-rise co-op complex |
| Throggs Neck | `throggs-neck` | 7 | Suburban-ish, single-family |
| Hunts Point | `hunts-point` | 8 | Commercial/industrial |
| Kingsbridge | `kingsbridge` | 9 | Pre-war residential |
| Co-op City | `co-op-city` | 10 | Large residential complex |

Bronx hub page: `/service-areas/bronx/` — this is the high-authority hub that links to all Bronx neighborhood pages.

## Secondary Territory — Westchester County

Westchester is the expansion ring where Vinny already serves clients. Build area pages after Bronx core is established.

**Westchester areas:**

| Area | Slug | Priority |
|---|---|---|
| Mount Vernon | `mount-vernon` | 1 (borders Bronx, strong adjacency) |
| New Rochelle | `new-rochelle` | 2 |
| Yonkers | `yonkers` | 3 |
| Tarrytown | `tarrytown` | 4 |
| White Plains | `white-plains` | 5 |
| Pleasantville | `pleasantville` | 6 |
| Hawthorne | `hawthorne` | 7 |

Westchester hub page: `/service-areas/westchester/` — links to all Westchester city pages.

## Queens — Hard Boundary Rules

WePipe actively targets: Ridgewood, Bushwick, Maspeth, Glendale, Middle Village, East Williamsburg, Sunnyside, Jackson Heights, Woodside, Elmhurst, Rego Park, Forest Hills, Corona, Flushing, LIC, Astoria.

**Vinny must NOT build area pages for any neighborhood WePipe targets.**

If Vinny ever serves a Queens call, those jobs can be referenced on the site, but do not build dedicated service × area pages for WePipe's core neighborhoods.

**Vinny CAN eventually target (Phase 2 or later):** College Point, Whitestone, Bayside, Bellerose, Queens Village — northeast Queens that is geographically adjacent to the Bronx. Only after Bronx core and Westchester are established.

**Timeline rule:** No Queens content pages before Month 4. Bronx first. Westchester second. Queens last.

## WePipe Cross-Network Linking Rules

Cross-linking between Vinny's and WePipe is legitimate and beneficial when done correctly.

**Allowed:**
- Vinny blog post about drain cleaning in pre-war buildings → reference WePipe as the boiler specialist for Queens/Brooklyn readers (topical complement, not competition)
- WePipe blog post about NYC plumbing in older buildings → reference Vinny for Bronx/Westchester readers
- 1 contextual cross-link per post maximum
- Anchor text must be topical: "boiler specialists serving Queens and Brooklyn" or "drain cleaning in the Bronx"
- Never link to a directly competing page (Vinny's emergency plumber page → WePipe's emergency plumber page is prohibited)
- Cross-links should feel editorially earned — a reader in that moment should benefit from the reference

**Prohibited:**
- Linking to WePipe from Vinny's service pages or area pages
- Linking competing service types (Vinny's drain cleaning → WePipe's drain cleaning is prohibited — WePipe has zero drain content, so this is safe, but monitor WePipe for future drain content and enforce separation)
- Manufactured link exchanges with no editorial context

---

# SECTION 12 — CONTENT STRATEGY & BLOG LANE

## Vinny's Blog Lane (own these topics)

Vinny's brand name contains "Drain Cleaning." This is the primary content identity. These topics belong to Vinny — WePipe has zero or minimal coverage:

**Core Vinny topics (write these first, WePipe has zero content here):**
- Drain cleaning methods and cost
- Hydro-jetting / power-jet service
- Sewer line cleaning, inspection, repair
- Main line blockages
- Drain backup in Bronx apartments / buildings
- Cast iron drain decay in pre-war buildings
- Emergency pipe burst response
- Pipe repair: galvanized, cast iron, copper, PVC
- Leak detection in Bronx/Westchester buildings
- Fixture installation (toilets, faucets, disposals)
- Pre-war Bronx building plumbing issues
- Westchester-specific plumbing content (older homes, well systems)
- Restaurant / commercial drain cleaning
- 24/7 emergency plumbing in the Bronx

**WePipe's blog lane (do NOT duplicate these — they own this territory):**
- Boiler installation/replacement deep-dives (steam heat, Navien, hydronic systems)
- HVAC mechanical systems (fan coil units, mini-splits, hydronic)
- Gas piping/mechanical piping content
- Local Law 152 NYC gas inspections
- Steam radiator troubleshooting
- Brooklyn/Queens-specific regulatory content

**Shared topics — Vinny writes with Bronx/Westchester angle, WePipe writes with Brooklyn/Queens angle:**
- Water heater issues → Vinny: "Water Heater Not Working in the Bronx" vs WePipe: Brooklyn/Queens angle
- Pre-war building plumbing → different boroughs, different content
- Emergency plumbing → different geographic modifier makes these non-competing

**Rule:** If WePipe has a post on a topic, Vinny must write a meaningfully different article: different geographic modifier, different angle, different examples, different FAQs. Never produce near-duplicate content.

## Blog Post Structure Standard

Every blog post targets an informational query. Apply the answer-first structure:

1. Use the primary search question as the H1 when it reads naturally: `Why Does a Drain Keep Backing Up?`
2. Immediately below the H1: direct answer in the first sentence. No preamble. No hedging.
   - Example: `A drain that keeps backing up almost always has a partial blockage in the main line, not just the fixture trap.`
3. The first sentence must directly answer the question — no "great question" throat-clearing.
4. Follow with supporting context, qualifications, detail.
5. Use question-based H2s throughout where they map to genuine follow-up searches.
6. Article links to the relevant service page (a drain post links to `/services/drain-cleaning/`).
7. CTA block at bottom — call or contact.
8. `metaTitle` includes primary keyword + `| Vinny's Pipe Repair`
9. `metaDescription` answers the question in one sentence with a local signal.

---

# SECTION 13 — BLOG POST QUEUE (PRIORITIZED)

**This is the living blog content calendar. Check this before writing any new post. Update as posts are published.**

## Priority 1 — Write these first (highest search volume, Vinny owns these topics cleanly)

| # | H1 (Question Format) | Target Query | Service Link | Status |
|---|---|---|---|---|
| 1 | Why Does My Drain Keep Backing Up? | drain keeps backing up bronx | /services/drain-cleaning/ | — |
| 2 | How Much Does Drain Cleaning Cost in the Bronx? | drain cleaning cost bronx | /services/drain-cleaning/ | — |
| 3 | Pipe Burst at Night in the Bronx: What to Do Before the Plumber Arrives | emergency pipe burst bronx | /services/emergency-plumbing/ | — |
| 4 | What Is Hydro-Jetting and When Do You Need It? | hydro jetting drain cleaning | /services/hydro-jetting/ | — |
| 5 | How Do You Know If Your Main Sewer Line Is Clogged? | sewer line clogged signs | /services/sewer-repair/ | — |
| 6 | Why Do Old Bronx Apartments Have Constant Drain Problems? | bronx apartment drain problems | /services/drain-cleaning/ | — |
| 7 | Water Heater Not Working in the Bronx — How to Diagnose the Problem | water heater not working bronx | /services/water-heater/ | — |
| 8 | What Causes Low Water Pressure in a Bronx Apartment? | low water pressure bronx | /services/pipe-repair/ | — |

## Priority 2 — Write in Month 2

| # | H1 (Question Format) | Target Query | Service Link | Status |
|---|---|---|---|---|
| 9 | How Do You Replace Cast Iron Drain Pipes in a Pre-War Bronx Building? | cast iron pipe replacement bronx | /services/pipe-repair/ | — |
| 10 | Sewer Camera Inspection in the Bronx: What to Expect | sewer camera inspection bronx | /services/sewer-inspection/ | — |
| 11 | How Long Does a Water Heater Last in a Bronx Apartment? | water heater lifespan bronx | /services/water-heater/ | — |
| 12 | What Should You Do When a Toilet Keeps Running? | toilet keeps running fix | /services/fixture-installation/ | — |
| 13 | Emergency Plumber in the Bronx — What to Look For at 2am | emergency plumber bronx | /services/emergency-plumbing/ | — |
| 14 | Why Westchester Homes Need Annual Plumbing Inspections | westchester plumbing inspection | /services/pipe-repair/ | — |
| 15 | How to Find a Hidden Water Leak in a Bronx Co-op | hidden water leak detection | /services/leak-detection/ | — |

## Priority 3 — Month 3+ (longer tail, Westchester, commercial)

| # | H1 (Question Format) | Target Query | Service Link | Status |
|---|---|---|---|---|
| 16 | Drain Cleaning for Restaurants and Commercial Properties in the Bronx | commercial drain cleaning bronx | /services/commercial-plumbing/ | — |
| 17 | How Does a Garbage Disposal Get Installed? | garbage disposal installation bronx | /services/fixture-installation/ | — |
| 18 | Boiler Not Working in the Bronx? Here's How to Diagnose It | boiler not working bronx | /services/boiler-service/ | — |
| 19 | What Is the Difference Between Drain Cleaning and Sewer Repair? | drain cleaning vs sewer repair | /services/drain-cleaning/ | — |
| 20 | How Much Does a Water Heater Cost to Replace in New York? | water heater replacement cost nyc | /services/water-heater/ | — |
| 21 | Why Mount Vernon Homes Have Frequent Drain Issues | mount vernon drain cleaning | /services/drain-cleaning/ | — |
| 22 | Frozen Pipe Prevention in the Bronx and Westchester | frozen pipes prevention bronx | /services/pipe-repair/ | — |
| 23 | What Causes Sewage Smell in a Bronx Apartment? | sewage smell apartment bronx | /services/sewer-repair/ | — |

**Rule:** Do not publish a blog post that opens with a hedging paragraph before answering the question. The first sentence under the H1 must answer it directly.

**Rule — Every blog post must have a real job photo.** The `photo` and `photoAlt` frontmatter fields are required on all blog posts. Use a real job photo from `public/images/jobs/` that relates to the post topic. Do not use generic brand photos (van, logo, portrait) as the blog post photo unless the post is specifically about Vinny or the business. Do not leave `photo` empty. Do not reuse the same photo across multiple blog posts.

**Rule — Every blog post must render an answer capsule.** The blog template at `src/pages/blog/[slug].astro` renders a styled "Quick Answer" capsule using `entry.data.excerpt`. This capsule is the AI Overview / ChatGPT citation target. The excerpt must pass the strip test: strip everything after the first sentence — does it directly answer the headline question? If no, rewrite the first sentence before publishing. Never bypass the capsule or render the excerpt as a plain paragraph.

---

# SECTION 14 — GBP CONTENT CADENCE

Every published job story should become a Google Business Profile post within the same week it goes live.

**Post format:**
- Upload the job photo
- 2 sentences: what the job was + one specific local detail (building type, neighborhood, what was fixed)
- The post must name the service explicitly: drain cleaning, pipe repair, water heater, emergency plumbing, sewer. Do not use vague language like "we did some work."
- "Learn more" button → job story URL

**Service naming in posts — use these exact terms:**
- Drain work → "drain cleaning," "clogged drain," "drain backup," "hydro-jet service"
- Sewer work → "sewer cleaning," "main line blockage," "sewer repair"
- Pipe work → "pipe repair," "burst pipe repair," "galvanized pipe replacement"
- Water heater → "water heater replacement," "water heater repair," "no hot water"
- Boiler → "boiler repair," "no heat," "boiler installation"
- Emergency → "emergency plumbing," "24/7 plumber"

**Cadence:** 2 posts per week. Post existing stories in order, starting with the closest Bronx areas to Vinny's address.

**Rule:** Never post all stories at once. Consistent velocity (2/week) outperforms a burst. Google interprets steady posting as an active business.

**When rolling out a prepped story:** Flip `published: false → true`, rebuild, then post to GBP same day.

---

# SECTION 15 — GBP Q&A SEEDING (One-time, high-value)

Go into Vinny's GBP Q&A section and seed questions as a customer would ask them, then answer as the business. These appear directly in GBP search results, add keyword-rich content to the profile, and almost no competitor does this.

**Seed these questions:**
1. "Do you unclog main sewer lines in the Bronx?" → Full answer covering method (snake, hydro-jet), residential and commercial, same-day availability
2. "How quickly can you respond to an emergency pipe burst?" → Realistic response window, service area, 24/7 availability
3. "Are you licensed for plumbing in New York City?" → Answer with NYC license info once confirmed
4. "Do you work in Westchester County?" → Full answer covering which cities/towns
5. "What's the difference between drain cleaning and hydro-jetting?" → Explain the difference and when each is appropriate
6. "Do you work in occupied apartment buildings?" → Answer covering tenant coordination, access, typical process
7. "Do you do boiler work or just plumbing and drains?" → Answer clarifying service range

---

# SECTION 16 — LOCAL SEO

Google states that local results are primarily based on **relevance, distance, and prominence**. The website improves relevance and contributes to prominence, but cannot manufacture proximity.

The website should clearly establish:
- services
- locations served
- business identity
- expertise and experience
- real evidence (job stories, photos)
- contact information

## NAP Consistency

The same business name, phone, and address must appear byte-identically:
- Site header and footer
- Contact page
- Schema (business.json → auto-populated)
- Google Business Profile
- All citation directories (Apple Maps, Bing Places, Yelp, Angi, HomeAdvisor, BBB, Thumbtack, Porch, Nextdoor)

**Business name canonical form:** `Vinny's Pipe Repair & Drain Cleaning` — ampersand, not "and." This exact form on the site, in schema, in GBP, and in all citations. No variations.

## Citation Targets (Priority Order)

Build citations at these directories with identical NAP:
1. Google Business Profile (primary)
2. Apple Maps
3. Bing Places for Business
4. Yelp
5. HomeAdvisor / Angi
6. BBB (Better Business Bureau)
7. Thumbtack
8. Porch
9. Nextdoor (Bronx neighborhoods)
10. Houzz

Consistent NAP across 10+ directories is associated with significantly higher AI citation rates.

## Review Strategy

Reviews are the fastest map pack lever. Every completed job is a review request opportunity.

**Process:** Same day as job completion → text or email the customer a direct link to the GBP review. Do not wait a week.

**Target:** 5 genuine reviews in the first 30 days post-launch. This alone can move the map pack.

---

# SECTION 17 — SEARCH INTENT

Every important page needs a clear primary intent.

## Transactional Intent (high CTA priority)
- Emergency plumber in the Bronx
- Drain cleaning in the Bronx
- Pipe repair Bronx
- Sewer backup Bronx

Prioritize: service, problem solved, location, trust, availability, CTA.

## Commercial Investigation Intent
- Water heater installation Bronx
- Drain cleaning cost Bronx
- Boiler service Bronx

Explain: options, process, what Vinny provides, cost range when possible.

## Informational Intent
- Why does my drain keep backing up?
- How do you fix a burst pipe?
- How long does a water heater last?

Answer the question thoroughly, then connect naturally to the relevant service page.

---

# SECTION 18 — H1 AND TITLE TAG STANDARDS

Every page must have a unique title tag and one clear H1. Generic H1s ("Welcome," "Our Services") are not acceptable on any page that should rank.

| Page Type | Title Tag Pattern | H1 Pattern |
|---|---|---|
| Homepage | `Plumber & Drain Cleaning in the Bronx, NY \| Vinny's Pipe Repair` | `Bronx plumber & drain cleaning — Vinny's Pipe Repair, available 24/7.` |
| Service hub | `Plumbing & Drain Services in the Bronx \| Vinny's Pipe Repair` | `Plumbing & Drain Cleaning Services in the Bronx` |
| Service page | `{Service} in the Bronx, NY \| Vinny's Pipe Repair` | `{Service Name} in the Bronx & Westchester` |
| Area hub (Bronx) | `Plumber & Drain Cleaning in the Bronx \| Vinny's Pipe Repair` | `Plumber & Drain Cleaning in the Bronx, NY` |
| Area hub (Westchester) | `Plumber in Westchester County, NY \| Vinny's Pipe Repair` | `Plumber & Drain Service in Westchester County` |
| Area page | `{Service} in {Neighborhood}, {Borough} \| Vinny's Pipe Repair` | `Plumber & Drain Cleaning in {Neighborhood}, {Borough}` |
| Service × area | `Drain Cleaning in {Neighborhood}, {Borough} \| Vinny's Pipe Repair` | `Drain Cleaning in {Neighborhood}, {Borough}` |
| Job story | Primary question format (see Section 9) | Same as metaTitle question |
| Blog post | Primary search question naturally phrased | First sentence directly answers the question |
| About | `About Vinny's Pipe Repair — Bronx Plumber & Drain Expert` | Business + founder narrative with Vinny's name |
| Contact | `Contact Vinny's Pipe Repair — Bronx Plumber \| (646) 938-4496` | `Contact Vinny's Pipe Repair — Bronx & Westchester` |
| Emergency | `Emergency Plumber in the Bronx, NY — Available 24/7 \| Vinny's Pipe Repair` | `Emergency Plumber in the Bronx — We Answer 24/7` |

---

# SECTION 19 — SCHEMA / JSON-LD

Use JSON-LD. Build from centralized helpers in `src/lib/schema.ts`. One `@graph` per page. Stable `@id` values:
- `https://vinnyspiperepairdraincleaning.com/#business`
- `https://vinnyspiperepairdraincleaning.com/#website`

| Page | Schema Types |
|---|---|
| Homepage | `Plumber` + `LocalBusiness` + `WebSite` |
| Service pages | `Service` (with `Offers` node) + `BreadcrumbList` + `FAQPage` |
| Area hub pages | `LocalBusiness` with `areaServed` + `BreadcrumbList` + `FAQPage` |
| Service × area pages | `Service` (with `Offers` + `areaServed`) + `BreadcrumbList` + `FAQPage` |
| Job story pages | `Article` (headline, `abstract`=answerBox, ISO 8601 dates) + `BreadcrumbList` |
| Blog posts | `BlogPosting` (Person author, `abstract`=excerpt, ISO 8601 dates) + `BreadcrumbList` |
| About | `Person` schema for Vinny with `@id` matching blog author `@id` |
| Emergency | `EmergencyService` or `LocalBusiness` with 24/7 openingHours |

**Rules:**
- `Plumber` is a valid schema.org LocalBusiness subtype — use it
- Every `Service` schema must include an `Offers` node: free estimate, $0, USD
- `datePublished` and `dateModified` must be ISO 8601: `2026-01-14`, not `Jan 14, 2026`
- Do not mark up fake reviews, ratings, or testimonials
- Schema must accurately describe visible content — never fabricate properties

## Vinny's Person Schema (About Page)

```json
{
  "@type": "Person",
  "@id": "https://vinnyspiperepairdraincleaning.com/about#vinny-laca",
  "name": "Vinny Laca",
  "jobTitle": "Owner & Founder",
  "worksFor": {
    "@type": "Organization",
    "@id": "https://vinnyspiperepairdraincleaning.com/#business",
    "name": "Vinny's Pipe Repair & Drain Cleaning"
  },
  "url": "https://vinnyspiperepairdraincleaning.com/about/"
}
```

This `@id` must match the `author.@id` on every blog post's BlogPosting schema exactly.

---

# SECTION 20 — GEO / AI SEARCH STANDARDS

Optimize AI visibility through the same fundamentals as normal search:

- Crawlable HTML
- Indexable pages
- Useful content
- Clear entities
- Direct answers
- Strong internal links
- Original first-hand information
- Accurate structured data
- Trustworthy real experience

## Author Schema — Required on All Blog Posts

Every blog post must use a `Person` author in BlogPosting schema, not `Organization`. The schema `@id` must match the about page's Person schema exactly (see Section 19).

**Visible byline — required on all blog posts:**

```
By Vinny Laca, Owner & Founder · Vinny's Pipe Repair & Drain Cleaning · Licensed NYC Plumber
```

The visible byline must match the schema author.

## `abstract` Property on BlogPosting — Required

Every BlogPosting schema must include `"abstract": entry.data.excerpt` — this exposes a standalone summary in structured data that AI systems can extract without reading the full page.

## robots.txt — AI Bot Rules (Permanent)

Maintain a split between AI search crawlers (allowed) and AI training crawlers (blocked):

```
# Allow AI search/citation crawlers
User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

# Block AI training crawlers (no citation benefit)
User-agent: GPTBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: Bytespider
Disallow: /

User-agent: Applebot-Extended
Disallow: /

User-agent: *
Allow: /

Sitemap: https://vinnyspiperepairdraincleaning.com/sitemap-index.xml
```

**Critical:** OAI-SearchBot is OpenAI's search crawler (powers ChatGPT citations). GPTBot is OpenAI's training crawler. Blocking GPTBot does NOT hurt ChatGPT citations. Never confuse these two.

## Quarterly Content Refresh — Required

50% of AI citations come from content less than 13 weeks old. All blog posts must be reviewed and updated on a quarterly cadence. "Updated" means adding at least one new H2, updating a cost figure, or adding a new FAQ — not just changing the date.

**Quarterly refresh schedule (set after launch):**
- Q1: First full quarter post-launch — review all blog posts. Update cost figures, add new sections from GSC query data.
- Q2, Q3, Q4: Continue cadence

**Claude behavior:** At the start of any session on or after a refresh date, surface the reminder proactively.

## AI Citation Tracking — GA4 Setup (One-Time)

*Admin → Data Display → Channel Groups → Create new channel group → Add rule:*
- Channel name: **AI Referrals**
- Source matches regex: `chatgpt\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|you\.com|phind\.com`

## GSC — AI Overview Impressions

*Performance → Search Appearance → "AI Overviews" filter*

---

# SECTION 21 — LOCAL CONTENT STANDARDS

Local content must provide actual local value. Never swap city names in generic paragraphs.

**Good local anchors for Bronx area pages:**
- Building type specifics (pre-war brick, tenements, Art Deco co-ops)
- Neighborhood history (industrial Mott Haven, Parkchester's 1940s construction era)
- Bronx-specific infrastructure issues (aging cast iron drain systems, pre-war galvanized pipes)
- DOB permit requirements specific to the Bronx
- Local housing types: Grand Concourse buildings, Riverdale single-family, South Bronx multi-family

**Good local anchors for Westchester area pages:**
- City-specific housing eras (Mount Vernon's late-19th century worker housing, New Rochelle early-20th)
- Westchester water system (private wells vs. municipal — different from NYC)
- County-specific plumbing code considerations
- Local building stock (Yonkers historic districts, White Plains commercial)

**Required for every area page before indexing:**
1. At least one genuine local anchor (building era, historical context, real local characteristic)
2. Area-specific FAQs — no two area pages share the same FAQ questions
3. At least one internal link to the most relevant service page

If an area page fails these tests, set `noindex: true` until the gap is filled.

---

# SECTION 22 — INTERNAL LINKING ARCHITECTURE

Internal linking is a core part of the architecture. Every important page should:
- Have internal links pointing to it (no orphan pages)
- Link to its parent topic
- Link to relevant related pages
- Link to relevant commercial pages

## Navigation Flows

```
Homepage
  → /services/              (via nav + "What we do" section)
  → /service-areas/         (via nav + area tiles section)
  → /service-areas/[area]/[job-slug]  (via "Recent work" cards)
  → /emergency/             (via emergency bar + CTA section)

/service-areas/bronx/  (Bronx hub)
  → /service-areas/[bronx-neighborhood]/[service-slug]  (services in neighborhood)
  → /services/[slug]                                     (when no local page yet)
  → /service-areas/[bronx-neighborhood]/[job-slug]       (job story cards)

/service-areas/[area]/[service-slug]  (service×area page)
  → /service-areas/[area]/[job-slug]   (job story cards)
  → /service-areas/[area]/             (back-link: "All work in [Area]")
  → /services/[slug]                   (back-link: "[Service] across Bronx & Westchester")

/service-areas/[area]/[job-slug]  (job story)
  → /service-areas/[area]/             (back-link: "More work in [Area]")
  → /service-areas/[area]/[service-slug]  (back-link: "[Service] in [Area]")
  → /contact                           (back-link: "Need similar work done?")

Blog posts
  → /services/[relevant-service-slug]  (always link to the commercial service)
  → /contact or /emergency             (CTA at bottom)
```

## Breadcrumb Structure

```
Area hub:          Home > Service Areas > [Area]
Service×area:      Home > Service Areas > [Area] > [Service Name]
Job story:         Home > Service Areas > [Area] > [Job Title]
Service page:      Home > Services > [Service Name]
Blog post:         Home > Blog > [Post Title]
```

Breadcrumb schema (`BreadcrumbList`) must match visible breadcrumbs exactly.

---

# SECTION 23 — CONVERSION

SEO exists to drive phone calls and form submissions. Every commercial page must make the next action obvious.

**Primary CTAs:**
- Call Vinny: `<a href="tel:+16469384496">(646) 938-4496</a>` — always a real HTML link, never JS
- Request service (form)
- Emergency line (prominent on every page)

**Emergency bar:** A sticky top or bottom bar with phone number and "Available 24/7" appears on mobile across all pages. This is especially critical for emergency and service pages.

**Rules:**
- Phone number must be a real `<a href="tel:...">` link
- Never make contact information dependent on JavaScript
- CTA appears at minimum: hero, mid-page, and bottom of every service/area page
- Blog posts: CTA block at bottom, after final paragraph

---

# SECTION 24 — TECHNICAL STANDARDS

## Crawlability

Every important page must be reachable through normal HTML links.

```
HTTP 200 → crawlable → indexable → correct canonical → in sitemap → reachable through internal links → useful HTML content
```

Do not rely on the XML sitemap as the only discovery mechanism.

Avoid:
- JS-only navigation
- Orphan pages (pages with no inbound internal links)
- Broken internal links
- Redirect chains
- Soft 404s
- Accidental noindex
- Robots blocks on important pages

## URLs

Use:
- Lowercase
- Hyphens
- Descriptive slugs
- Stable paths

Prefer:
```
/services/drain-cleaning/
/service-areas/bronx/
/service-areas/mott-haven/drain-cleaning/
```

Never change an established URL without evaluating SEO impact and implementing the appropriate 301 redirect.

## Canonicalization

Every indexable page must have a self-referencing canonical:
- HTTPS
- Absolute URL
- Production domain
- Canonical URL matches preferred URL and sitemap

## Sitemap

Astro's `@astrojs/sitemap` generates at `/sitemap-index.xml`. Add redirect from `/sitemap.xml`:

```js
// astro.config.mjs
redirects: {
  '/sitemap.xml': '/sitemap-index.xml',
},
```

Include in `robots.txt`:
```
Sitemap: https://vinnyspiperepairdraincleaning.com/sitemap-index.xml
```

---

# SECTION 25 — E-E-A-T / TRUST

Where true and useful, show:
- Vinny's name and owner identity (he is the face of the business)
- Real credentials and licenses (NYC plumbing license)
- Years of experience (10+)
- Real job photos with descriptive context
- Actual project stories
- Customer reviews (import genuine reviews to the site or link to GBP)
- Clear service area (Bronx + Westchester)
- Real phone number (clickable)
- Real address (once confirmed)

Do not manufacture expertise. Do not invent credentials, project stories, reviews, or response times.

**About page priority:** Vinny's about page must be the strongest trust page on the site. It should feature:
- His name and photo
- 10+ years experience narrative
- License number (linked to NYC DCA verification page)
- Service area story (why he serves the Bronx and Westchester)
- Building types he specializes in (pre-war, tenements, Westchester homes)

---

# SECTION 26 — IMAGES

Prefer real job photography:
- Drain cleaning in action
- Pipe repair and replacement
- Before/after pipe condition
- Water heaters and boilers
- Bronx building exteriors or interiors (with permission)
- Vinny working (personal branding)

**Optimize:**
- Descriptive SEO filenames: `mott-haven-drain-cleaning-cast-iron-apartment.jpg`
- Appropriate dimensions, compression, modern formats (WebP via Astro image pipeline)
- Responsive delivery, lazy loading below the fold
- Explicit width and height on every `<img>` to prevent layout shift (CLS)

**Alt text describes the image for accessibility and context:**
- Good: `Vinny replacing deteriorated cast iron drain pipe in a Mott Haven pre-war apartment`
- Bad: `best plumber bronx drain cleaning pipe repair ny`

---

# SECTION 27 — PERFORMANCE

Use Astro's static architecture to keep pages fast.

Prioritize:
- Minimal JS (target: near zero client JS)
- Static HTML
- Optimized images (Astro image component, explicit dimensions)
- Efficient fonts (preload, `font-display: swap`)
- Minimal third-party scripts
- No unnecessary client-side fetching

Monitor:
- LCP (Largest Contentful Paint)
- INP (Interaction to Next Paint)
- CLS (Cumulative Layout Shift)
- Mobile usability

Do not optimize solely for a Lighthouse score. Optimize the actual mobile experience — Bronx users searching from their phone at 2am need fast-loading CTAs.

---

# SECTION 28 — ANALYTICS & SEARCH CONSOLE

After launch, monitor:

**Search Console:**
- Impressions by query and page
- Click-through rates
- Indexing status
- Core Web Vitals
- Coverage errors

**GA4 Key Events to star:**
- `lead` (form submission)
- `call` (phone link click)
- `emergency_call` (emergency page phone click)
- `email_click`

**GA4 Setup — AI Referrals channel group:** See Section 20.

**Organic comparison:** Set up GA4 organic-only comparison (Admin → Data Display → Comparisons) to separate organic from direct and paid.

---

# SECTION 29 — ANSWERBOX FIRST-SENTENCE STANDARD (GEO Enforcement)

This is the most common failure mode in job story writing. Enforce this before every publish.

## The Standard

**The first sentence of every answerBox must directly answer the headline question.**

Pattern test: strip everything after the first sentence. Does that sentence alone answer the headline? If no — rewrite it.

**Common failure modes:**
- "In [Area]'s [building type]..." → sets context, delays answer
- "Original [X] in [area] buildings..." → describes the problem, not the answer
- "A [building type] in [area]..." → describes the subject, not the answer

**Correct patterns:**
- "You clear [X] by [method]..." → answers a "how do you" question
- "Yes. [Explanation]..." → answers a yes/no question
- "The [drain/pipe] [fails/backs up] because [reason]..." → answers a "why does" question
- "[X] should be replaced when [condition]..." → answers a "when should" question

**Why this matters:** ChatGPT, Perplexity, and Google AI Overviews extract the first clear answer statement from a page. If the first sentence is context, the AI reads it as setup and may look elsewhere for the answer. If the first sentence IS the answer, it is citation-ready.

## Audit Standard Before Publishing

Before setting `"published": true` on any job story, verify:
1. Does the first sentence of `answerBox` directly answer the `headline` question?
2. Is the full `answerBox` self-contained — readable without the rest of the page?
3. Is it 40–70 words? (Target — not a hard rule)
4. Does it avoid fabricated local details?

If item 1 fails, rewrite before publishing.

---

# SECTION 30 — ZERO TOLERANCE — NEVER FABRICATE

Do not invent:
- Licenses or certifications
- Reviews or testimonials
- Customer names or quotes
- Project details or photos
- Response times or guarantees
- Staff members
- Office locations
- Years in business (unless confirmed)
- Local facts (regulations, neighborhood history) — research and source them

**A visible `TODO` always beats plausible fiction.**

---

# SECTION 31 — LAUNCH CHECKLIST

## Technical
- [ ] HTTPS live on production domain
- [ ] Consistent non-www canonical (match GBP URL)
- [ ] No staging URLs in production output
- [ ] No accidental noindex on important pages
- [ ] robots.txt present with AI bot rules
- [ ] XML sitemap generated and accessible
- [ ] `/sitemap.xml` redirects to `/sitemap-index.xml`
- [ ] Important pages return HTTP 200
- [ ] 404 page returns HTTP 404
- [ ] No broken internal links
- [ ] No redirect chains

## On-Page
- [ ] Unique title tags on all pages
- [ ] Unique meta descriptions on all pages
- [ ] One clear H1 on every page (includes location modifier)
- [ ] No keyword stuffing
- [ ] No thin location pages without real local content
- [ ] Answer-first structure on all blog posts

## Architecture
- [ ] Every important page has at least one inbound internal link
- [ ] Service hub links to all individual service pages
- [ ] Area hubs link to neighborhood pages and job stories
- [ ] Blog posts link to relevant service pages
- [ ] No orphan pages

## Schema
- [ ] Business schema: Plumber + LocalBusiness, accurate NAP
- [ ] Person schema on about page (Vinny as founder)
- [ ] Blog posts: BlogPosting with Person author + abstract property + ISO 8601 dates
- [ ] Job stories: Article with abstract=answerBox
- [ ] Service pages: Service schema with Offers node
- [ ] No fake reviews or ratings
- [ ] JSON-LD valid (test with Google's Rich Results Test)

## Local
- [ ] NAP consistent: site, GBP, all citations
- [ ] GBP points to production URL
- [ ] GBP categories set: Plumber (primary), Drain Service (secondary), Emergency Plumber (secondary)
- [ ] GBP hours accurate
- [ ] GBP service area covers Bronx + Westchester
- [ ] At least 3 real job photos uploaded to GBP before launch
- [ ] GBP Q&A seeded (see Section 15)

## DNS & Email
- [ ] A record `@` → `76.76.21.21` (Vercel)
- [ ] CNAME `www` → `cname.vercel-dns.com`
- [ ] SPF TXT record: `v=spf1 include:_spf.google.com ~all`
- [ ] DKIM TXT record on `google._domainkey` (generate in Google Admin)
- [ ] DMARC TXT record on `_dmarc`: `v=DMARC1; p=quarantine; rua=mailto:[VINNY_EMAIL];`
- [ ] MX records pointing to Google Workspace
- [ ] Test email to mail-tester.com → score 9/10 or 10/10

## Performance
- [ ] Mobile usability passes Google test
- [ ] Images optimized with Astro image pipeline
- [ ] All images have explicit width + height
- [ ] No unnecessary JavaScript
- [ ] Core Web Vitals reviewed (LCP, INP, CLS)

---

# SECTION 32 — CONTENT GAP TRACKER — SERVICE × AREA

**This is the living rollout tracker. Update every cell when a story goes live. Check this before writing any new story to pick the highest-priority gap.**

Legend: `slug` = live story · `[slug]` = written, not yet published · `—` = not started

## Layer Model (How a Service × Area Keyword Gets Covered)

```
Layer 1 — Bronx hub page (/service-areas/bronx/)
  Exists as top-level authority page. Links to all neighborhood pages.

Layer 2 — Neighborhood area page (/service-areas/mott-haven/)
  One per neighborhood. Links to service×area pages below it.

Layer 3 — Service × area page (/service-areas/mott-haven/drain-cleaning/)
  Auto-generated when published job stories exist for that service × area combo.
  Gives Google a dedicated URL for "drain cleaning Mott Haven."

Layer 4 — Job story pages (/service-areas/mott-haven/[job-slug]/)
  One real job per story. Each targets one primary service × area keyword.
  Links back to both the area hub AND the parent service×area page.

Layer 5 — Service page (/services/drain-cleaning/)
  Sitewide authority for that service. Links back to area job stories.

Layer 6 — Blog posts (/blog/[slug]/)
  Informational support. "Why does my drain back up" → links to /services/drain-cleaning/.
```

## Priority Rules

1. **Drain cleaning first.** It is in Vinny's brand name. Every core Bronx area should have at least one drain story before anything else.
2. **Core Bronx neighborhoods before Westchester.** Depth before breadth.
3. **Within a tied area, use this service priority:** Drain Cleaning > Pipe Repair > Emergency Plumbing > Water Heater > Boiler > Fixture Install > Sewer Repair > Leak Detection > Commercial

## Core Bronx Matrix

| Service | Mott Haven | Fordham | Riverdale | Tremont | Pelham Bay | Parkchester |
|---------|------------|---------|-----------|---------|------------|-------------|
| Drain Cleaning | — | — | — | — | — | — |
| Pipe Repair | — | — | — | — | — | — |
| Emergency Plumbing | — | — | — | — | — | — |
| Water Heater | — | — | — | — | — | — |
| Boiler Service | — | — | — | — | — | — |
| Fixture Install | — | — | — | — | — | — |
| Sewer Repair | — | — | — | — | — | — |
| Leak Detection | — | — | — | — | — | — |

## Westchester Matrix

| Service | Mount Vernon | New Rochelle | Yonkers | Tarrytown | Pleasantville |
|---------|-------------|-------------|---------|-----------|---------------|
| Drain Cleaning | — | — | — | — | — |
| Pipe Repair | — | — | — | — | — |
| Emergency Plumbing | — | — | — | — | — |
| Water Heater | — | — | — | — | — |
| Boiler Service | — | — | — | — | — |

## Rollout Instructions

When Vinny provides new job photos:

1. Identify the area (closest match to Vinny's address gets priority).
2. Check this matrix — find the highest-priority empty cell in that area using the priority order above.
3. Write the job story targeting that service × area keyword.
4. Photo filename: `[area]-[service]-[detail].jpg` (e.g. `mott-haven-drain-cleaning-cast-iron-apartment.jpg`).
5. Set `published: true`, run `astro build`.
6. **Update the matrix cell** with the new job story slug.
7. Update the "Top gaps" list in Section 36 to reflect the new state.
8. GBP post same day: photo + 2 sentences + link to job story URL.

## Keyword Format for All New Stories

metaTitle and headline must contain both a service keyword and the area with borough:

- `Drain Cleaning in Mott Haven, Bronx | Vinny's Pipe Repair`
- `Pipe Repair in Fordham, Bronx | Vinny's Pipe Repair`
- `Emergency Plumber in Riverdale, Bronx | Vinny's Pipe Repair`
- `Water Heater Replacement in Mount Vernon, NY | Vinny's Pipe Repair`

---

# SECTION 33 — TARGET SEARCH QUERIES (Launch Priority)

These are the customer searches we are building toward. Every content decision in the first 90 days should serve at least one of these.

**The logic:** Broad borough-level terms ("plumber Bronx") are owned by Yelp/HomeAdvisor. We win on neighborhood-specific queries and problem-based queries where big directories don't write useful content.

| # | Query | Status | What's Needed |
|---|---|---|---|
| 1 | `drain cleaning bronx` | — | Drain cleaning blog post + Mott Haven or Fordham drain story |
| 2 | `emergency plumber bronx` | — | /emergency/ page + 1 emergency job story in any Bronx area |
| 3 | `pipe repair bronx ny` | — | Pipe repair blog post + Bronx pipe story |
| 4 | `plumber mott haven bronx` | — | Mott Haven area page + 1 job story |
| 5 | `drain cleaning near me bronx` | — | GBP optimization + Bronx drain story |
| 6 | `water heater not working bronx` | — | Water heater blog post (no photo needed) |
| 7 | `clogged drain bronx ny` | — | Drain cleaning blog post |
| 8 | `plumber mount vernon ny` | — | Mount Vernon area page + 1 job story |
| 9 | `hydro jetting bronx` | — | Hydro-jetting blog post or service page |
| 10 | `sewer backup bronx` | — | Sewer repair blog post |

**At the start of each session, check this table and surface the highest unchecked item.**

---

# SECTION 34 — POST-LAUNCH PRIORITIES

Work in this order after the site goes live:

### Phase 1 — Crawl/Index (Days 1–3)
- Submit sitemap to Google Search Console
- Request indexing on: homepage, all service pages, all area pages, /emergency/, /contact/, /about/
- Submit GBP URL to Search Console

### Phase 2 — Technical (Week 1)
- Fix any indexing issues GSC surfaces
- Verify all important pages are indexed
- Confirm NAP matches GBP exactly

### Phase 3 — Commercial Content (Month 1)
- First 4 blog posts live
- First 6–8 job stories published (2/week)
- GBP posts running on cadence

### Phase 4 — Authority (Month 2–3)
- 5+ genuine reviews accumulated
- 10+ directory citations consistent
- Internal linking pass on all published pages
- LinkedIn article distribution (any blog post hitting 300+ GSC impressions)

### Phase 5 — Iteration (Month 3+)
- Use GSC data to identify near-ranking queries (positions 5–20)
- Improve those pages or create new content to capture them
- Expand Westchester area pages as job stories arrive

---

# SECTION 35 — ANTI-PATTERN LIST

Never implement:

- Cloaking
- Hidden keywords or links
- Fake offices or service-area addresses
- Fake reviews or testimonials
- Fake credentials or license numbers
- Doorway pages (pages existing solely for a geo/service keyword with no real content)
- Mass thin city pages (swapping city names in otherwise identical pages)
- Spun or scraped content
- Keyword-stuffed footers
- Keyword-density targets
- Schema that contradicts visible content
- Fake aggregate ratings
- JS-only navigation
- Sitemap-only orphan pages
- Pages created solely to increase URL count
- Near-duplicate content that mirrors WePipe's existing blog posts

If a tactic exists primarily to manipulate rankings rather than help users, stop and reassess.

---

# SECTION 36 — ROLLING TODO LIST

**When the user asks "what should we do next?" — read this section first. Check Section 32 and Section 33 as well.**

**No matter what the user opens with — even if they just say "hey" — surface the top item from this list within the first response.** The user may not remember what was planned. Your job is to remind them.

---

## IMPORTANT — Proactive SEO Behavior

Claude must surface SEO opportunities proactively, not just execute tasks. If there is a known improvement that has not been implemented, flag it. This includes:

- Architectural gaps (missing page layers, thin coverage, orphan pages)
- Content gaps (service × area combos with no job story)
- GBP opportunities (missing categories, post cadence falling behind)
- Technical issues (missing schema, canonical problems, slow pages)
- Internal linking gaps
- Review opportunities (every completed job = review request)

At the end of any session where code changes were made, include a one-line "SEO note" flagging the single most impactful unaddressed opportunity. Keep it short — one sentence, one action.

---

## Current Top Priority (update when done)

> **"The site doesn't exist yet. The first priority is to build the foundation from the _template: populate business.json with Vinny's confirmed NAP, build the 8 core service pages from services.json, and build the first 10 Bronx area pages from areas.json. First job story and first blog post go live on day 1 of launch."**

---

## Pre-Build — Must Confirm with Vinny Before Building

- [ ] Confirm full legal business name (verify "Vinny's Pipe Repair & Drain Cleaning" is exact)
- [x] Confirm Vinny's last name — **Vinny Laca** ✓
- [ ] Confirm business email address
- [ ] Confirm physical address or confirm home-based (affects schema address fields)
- [ ] Confirm NYC plumbing license number — required for trust content and schema
- [ ] Confirm GBP URL (get direct link to GBP listing)
- [ ] Confirm regular business hours (beyond 24/7 emergency)
- [ ] Confirm any certifications (manufacturer, training programs)
- [ ] Confirm Vinny's preferred Bronx neighborhoods (his actual service area core)
- [ ] Confirm Westchester cities he actively serves
- [ ] Get logo file (SVG preferred, PNG fallback)
- [ ] Confirm if there is an existing domain/email setup (DNS access needed)
- [ ] Confirm ZIP code — Thumbtack shows 10461 (Parkchester), verify with Vinny before adding to business.json

---

## Citation NAP Audit — Pending

Run through each profile manually and verify: business name = `Vinny's Pipe Repair & Drain Cleaning` (no "Corp"), phone = `(646) 938-4496`, website = `vinnyspiperepairdraincleaning.com`.

**Known issue:** Thumbtack lists the name as `Vinny's Pipe Repair & Drain Cleaning Corp` — remove "Corp" from that profile.

- [ ] Yelp — https://www.yelp.com/biz/vinnys-pipe-repair-and-drain-cleaning-bronx
- [ ] Angi — https://www.angi.com/companylist/us/ny/bronx/vinnys-pipe-repair-drain-cleaning-corporation-reviews-41742850.htm
- [ ] HomeAdvisor — https://www.homeadvisor.com/rated.VinnysPipeRepair.41742850.html
- [ ] Thumbtack — https://www.thumbtack.com/ny/bronx/24-hour-plumbers/vinnys-pipe-repair-drain-cleaning-corp/service/362193149452730369 ⚠️ remove "Corp" from name
- [ ] Google Business Profile — verify name, phone, website match exactly

---

## Build Queue — Phase 1 (Site Foundation)

- [ ] Fork _template to VinnysPipeRepair/vinny-site/
- [ ] Populate `src/data/business.json` with confirmed NAP
- [ ] Build `src/data/services.json` — 8 core services (see Section 7)
- [ ] Build `src/data/areas.json` — Bronx hub + 6 core Bronx neighborhoods + Westchester hub + 5 Westchester cities
- [ ] Apply visual design tokens (Section 4) — replace all _template design tokens
- [ ] Replace fonts: Barlow Condensed + Inter (remove Archivo + IBM Plex Sans)
- [ ] Build Homepage (H1 includes Bronx + drain + pipe + 24/7)
- [ ] Build /emergency/ page (this is a high-converting quick-win)
- [ ] Build /about/ page (Vinny, license, years, story)
- [ ] Build /contact/ page (NAP, form, hours, map embed if address confirmed)
- [ ] Configure DNS (see Section 31 checklist)
- [ ] Email DNS records (SPF, DKIM, DMARC, MX) — see global CLAUDE.md

---

## Content Queue — Phase 2 (First 30 Days Post-Launch)

- [ ] Blog post 1: "Why Does My Drain Keep Backing Up?" (Priority 1 from Section 13)
- [ ] Blog post 2: "How Much Does Drain Cleaning Cost in the Bronx?"
- [ ] Blog post 3: "Pipe Burst at Night in the Bronx: What to Do"
- [ ] Blog post 4: "Water Heater Not Working in the Bronx — How to Diagnose It"
- [ ] First 6 job stories (need real photos from Vinny — 2/week cadence)
- [ ] First GBP post: day 1 after launch (use a real job photo if available)
- [ ] GBP Q&A seeding (Section 15) — one-time, 30 min effort
- [ ] Submit sitemap to Search Console day 1
- [ ] Star GA4 key events: lead, call, emergency_call, form_submission

---

## SEO — Ongoing

- [ ] Review request process active day 1 — text every completed job customer a direct GBP review link
- [ ] 10 directory citations consistent (Apple Maps, Bing Places, Yelp, Angi, HomeAdvisor, BBB, Thumbtack, Porch, Nextdoor, Houzz)
- [ ] Google Search Console — monitor impressions, queries, indexing issues starting 2–4 weeks post-launch
- [ ] GA4 AI Referrals channel group setup (Section 20)
- [ ] First legitimate backlink: Bronx trade association, supplier, local directory

## Citations — Miles can do (no Vinny needed except one phone call per claim)

- [ ] Submit to **Apple Maps** — business.apple.com — name, phone, address. Vinny answers one verification call to claim.
- [ ] Submit to **Bing Places** — bingplaces.com — same info. Verification by phone or postcard.
- [ ] Submit to **Yelp** — biz.yelp.com — create listing. Vinny answers one call to claim ownership.
- [ ] Submit to **BBB** — bbb.org/accreditation — Miles fills out the application, but Vinny must sign + pay annual fee (~$400–600/yr NY). Flag to Enxhi as a Vinny decision.

## Citations — Needs Enxhi or Vinny directly (owner verification required)

- [ ] **Angi / HomeAdvisor Verified Pro** — angi.com → "Join as a Pro." Background check on business owner. Vinny or Enxhi must complete — cannot be done on their behalf. Once verified, send review request links to past customers from the Angi dashboard.
- [ ] **Nextdoor business profile** — nextdoor.com/business. Claim with business phone/address. Then ask every Bronx customer to leave a Nextdoor recommendation (same ask as a Google review). Neighborhood Favorite badge awarded automatically once 5–10 neighbors recommend in a 12-month window — no application, just earned.
- [ ] **BBB sign-off** — see above. Miles prepares, Vinny signs.

---

## Agent Skills — Build Queue

### Tier 1 — Build before or at launch

- [ ] `/job-story` — Write a complete jobs.json entry from a photo + job description. Enforces answerBox first-sentence standard, question-format headline, SEO photo filename, metaTitle with area + borough. Outputs GBP post copy ready to paste.
- [ ] `/pre-deploy` — Master pre-deploy checklist. Runs critical audits before any production deploy.
- [ ] `/internal-links` — Audits inbound internal link counts per page. Flags orphan pages.

### Tier 2 — Build after launch

- [ ] `/gbp-post` — Given a job story slug, writes exact GBP post copy: 2 sentences, service named explicitly, neighborhood named, correct "Learn more" URL.
- [ ] `/new-blog-post` — Scaffolds a complete `.md` file with correct frontmatter, answer-first H1, opening paragraph, placeholder H2s, service page link, CTA block.
- [ ] `/coverage-board` — Reads `jobs.json` live and generates the current service × area gap matrix. Shows what to write next based on priority rules.
- [ ] `/nap-audit` — Checks all phone/NAP data in templates against `business.json`.
- [ ] `/keyword-audit` — Scans all pages (Astro templates, blog posts, job stories, service pages, area pages) for keyword stuffing patterns that could harm rankings. Flags: unnatural keyword repetition within a paragraph, keyword-dense footers, meta titles/descriptions over-stuffed with the same term, area name repetition that reads as manufactured rather than natural, any pattern Google's spam policies would flag as manipulative. For each flag: shows the offending text, explains why it's a risk, and suggests a rewrite or removal. Also confirms what's fine — structured lists, natural service mentions, location modifiers used once per section — so nothing good gets removed.

---

# SECTION 37 — FINAL DECISION RULE

Before approving any change, ask:

```
CRAWL:
Can search engines discover it?

HTML:
Is the important content present without client-side JS?

INDEX:
Should this page be indexed?

INTENT:
Does it satisfy a real search intent?

UNDERSTANDING:
Is the subject/service/location unambiguous?

LOCAL:
Is the geographic relationship genuine?

INTERNAL:
Is it connected to the site's topical architecture?

TRUST:
Does the page demonstrate real business expertise/evidence?

SCHEMA:
Does structured data accurately describe visible content?

PERFORMANCE:
Does the implementation remain fast on mobile?

CONVERSION:
Can a customer easily call Vinny?

NETWORK:
Does this conflict with WePipe's geographic or topical territory? (see Section 11)

RISK:
Could this create duplication, doorway pages, scaled-content abuse,
keyword stuffing, misleading schema, or fake local signals?
```

If any important answer is negative, fix the architecture before continuing.

---

# Golden Rule

Build the site so that a search engine can understand the same thing a customer understands:

> **Vinny's Pipe Repair & Drain Cleaning is a real business run by a licensed plumber with 10+ years of experience. They fix drains, pipes, water heaters, and plumbing emergencies in the Bronx and Westchester. This page is the clearest, most useful answer for this particular search — and it makes it easy to call right now.**

Technical SEO makes the site discoverable.

Information architecture makes the topical relationships understandable.

Content satisfies intent.

Local signals establish geographic relevance.

Job stories + GBP posts drive map pack prominence.

Reviews + citations build real-world authority.

Internal links connect the entities.

**No website implementation guarantees rankings. The goal is to eliminate every avoidable SEO weakness and build the strongest controllable foundation — then let volume of real work (stories, reviews, GBP activity) compound over time.**
