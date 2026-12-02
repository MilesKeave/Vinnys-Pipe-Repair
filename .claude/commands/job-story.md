# Job Story — Write a Complete jobs.json Entry

Turns a job description (and optional photo) into a fully-formed, SEO-compliant job story entry. Writes directly into `jobs.json` and outputs GBP post copy ready to use the same day.

**Output:** Entry written to `jobs.json` + GBP post copy block.

---

## Step 1 — Gather inputs

You need three things before writing anything:

1. **Photo info** — what does the photo show? If the user provides a file path or image, view it. If they describe it in words, use that. Note: building type, visible equipment or pipe work, setting (basement, cleanout, bathroom, kitchen, exterior), any visible detail that localizes it.

2. **Area** — which Bronx neighborhood or Westchester city? Read `src/data/areas.json` and match to a slug. If unclear, ask.

3. **What was done** — even rough is enough: "cleared main line," "replaced cast iron drain," "installed water heater." Enough to identify the primary service.

If any of the three is missing and cannot be inferred, ask before proceeding.

---

## Step 2 — Identify the highest-priority gap

Read `src/data/jobs.json` to see which services already have stories in the identified area.

Apply this priority order to pick the service this story should target:

1. Drain Cleaning
2. Pipe Repair & Replacement
3. Emergency Plumbing
4. Water Heater Repair & Installation
5. Boiler Service
6. Fixture Installation
7. Sewer Repair
8. Leak Detection
9. Bathroom Plumbing
10. Hydro-Jetting
11. Commercial Plumbing

Pick the highest-priority service that:
- The photo / job description genuinely supports
- Does NOT already have a story in this area (or has fewer than others)

If the job maps to a service already covered, still use it — but flag the gap being skipped.

---

## Step 3 — Generate the photo filename

Pattern:
```
[area-slug]-[primary-service-keyword]-[building-or-detail].jpg
```

Examples:
- `mott-haven-drain-cleaning-cast-iron-apartment.jpg`
- `fordham-pipe-repair-galvanized-two-family.jpg`
- `mount-vernon-water-heater-replacement-colonial.jpg`

Rules:
- All lowercase, hyphens only
- Area slug first, then service keyword, then one specific detail
- No generic names like `IMG_1234.jpg` or `photo.jpg`

---

## Step 4 — Write the headline

Format: a genuine customer question. This is the H1 and the primary keyword target.

**Required formats:**
- "How do you [specific work] in a [building type] in [area]?"
- "Why does [specific problem] happen in [area] [building type]?"
- "What goes into [type of job] in [area]?"
- "When should you [replace/repair X] in a [area] [building type]?"

Rules:
- Must include the area name
- Must name the specific work or problem — not generic
- Must read like something a real person types into Google

**Bad:** "Drain Cleaning Mott Haven Bronx"
**Good:** "How do you clear a main line blockage in a pre-war Mott Haven apartment building?"

---

## Step 5 — Write the answerBox

This is the AI-citation target and the "THE SHORT ANSWER" box on the page.

**Hard rules:**
1. **First sentence must directly answer the headline question.** Strip everything after the first sentence — does it alone answer the question? If no, rewrite.
2. Self-contained — readable without the rest of the page
3. 40–70 words total (target, not a hard limit)
4. No fabricated local details
5. No preamble — opening with context ("In Mott Haven's pre-war buildings...") is wrong

**Correct first-sentence patterns:**
- "You clear [X] by [method]..." → answers "how do you"
- "The [problem] happens because [reason]..." → answers "why does"
- "[X] involves [steps]..." → answers "what goes into"
- "[X] should be replaced when [condition]..." → answers "when should"

**Test:** Read only the first sentence. Does it answer the headline? Yes = proceed. No = rewrite.

---

## Step 6 — Write problem + solution

**problem** (2–4 sentences):
- The customer's actual situation
- Building type and specific local context (pre-war Bronx tenement, Westchester colonial, co-op, two-family, commercial, garden apartment)
- The specific symptom that triggered the call
- Real detail — building age, number of units, pipe material — not vague

**solution** (3–5 sentences):
- What was actually done
- Technical and specific: name the method (hydro-jet, rooter snake, pipe liner), pipe material (cast iron, galvanized, ABS, copper), or diagnostic steps
- Include any inspection, testing, or verification step
- Include the outcome — what now works correctly

Vague solutions have zero trust value. "We fixed the drain" is useless. "The main line was cleared with a 100-foot electric rooter, then flushed at 2,500 PSI to remove residual grease. Fixtures drained normally on test." is correct.

---

## Step 7 — Write the remaining fields

**tag:** Borough or region in ALL CAPS — `"BRONX"` or `"WESTCHESTER"`

**title:** Short job title. Format: `"[Work type]: [sub-detail]"`
- "Drain cleaning: main line blockage, pre-war tenement"
- "Pipe repair: galvanized replacement, Bronx two-family"

**teaser:** 2–3 sentences. Mention building type, neighborhood detail, key problem solved. This is what a user reads before clicking.

**services:** Array of valid slugs. Read `src/data/services.json` for the full list. Valid slugs:
`drain-cleaning`, `pipe-repair`, `emergency-plumber`, `water-heater`, `sewer-repair`, `boiler-service`, `leak-detection`, `fixture-installation`, `bathroom-plumbing`, `hydro-jetting`, `commercial-plumbing`

Primary service first. Can include secondary services where genuinely applicable.

**metaTitle:** `"[Specific Job] in [Area Name], [Borough] | Vinny's Pipe Repair"` — under 60 characters if possible

**metaDescription:** One sentence. Service + location + one key differentiator. Under 155 characters.

**photoAlt:** Describe what's literally in the photo. Include area name and service keyword naturally. Never keyword-stuff.

**jobSlug:** URL-safe. Lowercase, hyphens, descriptive. Must be unique — check existing slugs in `jobs.json`.

**areaSlug:** Must match a slug in `src/data/areas.json` exactly.

**published:** `true` if ready to go live now. `false` if waiting on timing or photo file.

---

## Step 8 — Validate before writing

Run these checks:

- [ ] answerBox first sentence directly answers the headline (strip and test)
- [ ] answerBox is 40–70 words
- [ ] headline is a genuine customer question with area name in it
- [ ] title does not repeat the headline
- [ ] teaser mentions building type or problem detail — not generic
- [ ] solution names specific methods, materials, or diagnostic steps
- [ ] photoAlt describes the actual photo, not keywords
- [ ] metaTitle includes area + borough + "| Vinny's Pipe Repair"
- [ ] services array uses only valid slugs from services.json
- [ ] jobSlug is URL-safe and not already used in jobs.json
- [ ] photo filename follows `[area]-[service]-[detail].jpg` pattern

---

## Step 9 — Write directly into jobs.json

**Do not output a code block and ask the user to paste it.** Write the entry directly:

1. Read `src/data/jobs.json`
2. Append the new entry to the `jobs` array
3. Write the file back using the Write tool
4. Confirm: "Added `[jobSlug]` to jobs.json."

---

## Step 10 — Output the GBP post copy

Immediately after writing the file, output this block:

---

**GBP POST — use this the same day the story goes live**

Photo: [describe which photo to use — the job photo]

Caption:
> [Sentence 1: what the job was, naming the service explicitly — drain cleaning, pipe repair, water heater replacement, boiler service, etc. Sentence 2: one specific local detail — building type, neighborhood, what problem was solved.]
> See the full job → https://vinnyspiperepairdraincleaning.com/service-areas/[areaSlug]/[jobSlug]/

Button: Learn more

---

## Step 11 — Tell the user what to do next

After the GBP copy, give these next steps:

1. Copy the photo to `public/images/[filename].jpg`
2. Run `npm run build` to verify clean build
3. Push to main — Vercel deploys automatically
4. Post to GBP using the copy above — same day or next day

If `published: false`: "Flip to `true` in jobs.json and rebuild when ready."

Also tell the user which service and area pages just became indexed (if this was the first job for that service or area).

---

## What NOT to do

- Do not invent facts: no fake street names, no made-up building history, no fabricated customer details
- Do not keyword-stuff any field
- Do not use a photo filename already used in jobs.json
- Do not write a teaser that's just the title restated
- Do not open the answerBox with local context instead of the answer
- Do not ask the user to paste JSON — write it directly
