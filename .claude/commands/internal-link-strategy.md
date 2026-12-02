# Internal Link Strategy — Blog ↔ Job Story Audit

Scans every published job story and every blog post, identifies missing links in both directions, and outputs a concrete action list.

---

## Step 1 — Read all published job stories

```bash
python3 << 'EOF'
import json
with open('src/data/jobs.json') as f:
    data = json.load(f)
published = [j for j in data['jobs'] if j.get('published') is not False]
print(f"{len(published)} published stories")
for j in published:
    rp = j.get('relatedPost', {})
    print(f"  {j['areaSlug']}/{j['jobSlug']} | services={j.get('services',[])} | relatedPost={rp.get('url','NONE')}")
EOF
```

Record the full list: slug, areaSlug, services, title, headline, answerBox, problem, solution, and whether `relatedPost` is already set.

---

## Step 2 — Read all blog posts

```bash
ls src/content/blog/
```

For each blog post file, read:
- title, excerpt, category, date
- full body content
- any existing links to `/service-areas/` paths (already-wired story links)

```bash
grep -rn "service-areas" src/content/blog/ | grep -v "^Binary"
```

Record: which blog posts already link to which job stories.

---

## Step 3 — Read full content of every blog post

Read each `.md` file in `src/content/blog/` in full. You need the body text to understand the topic, not just the title.

---

## Step 4 — Semantic matching

For each published job story, evaluate against every blog post:

**A link from story → blog (`relatedPost`) is warranted when:**
- The blog post covers the same service type as the story's primary service
- OR the blog post's informational topic is directly relevant to the problem the job story documents
- AND the `relatedPost` field is not already set on that story

**A link from blog → story (inline) is warranted when:**
- The story is a real-world example of a problem, failure mode, or repair type the blog post discusses
- AND the blog post doesn't already link to that story
- The link must feel editorially natural — don't force links into sentences where they don't fit

**Match signals to look for:**
- Same service slug (`drain-cleaning`, `pipe-repair`, `water-heater`, etc.)
- Same building type (pre-war Bronx tenement, Westchester colonial, co-op, two-family, cast iron drain building)
- Same failure mode (clogged drain, main line blockage, burst pipe, no hot water, low pressure)
- Same area mentioned in the blog post body
- Blog post contains a generic example that the story is a real instance of

**Do NOT suggest a link when:**
- The connection is superficial (both involve plumbing, both are in New York)
- The blog post already links to that story
- The story already has `relatedPost` pointing to that blog
- The story's topic is too different from the blog post's central question

---

## Step 5 — Output the action list

Produce two tables:

### Table A — Add `relatedPost` to job story (story → blog)

| Story | Blog post to link | Why |
|---|---|---|
| `area/job-slug` | `/blog/post-slug/` | one sentence: what the topical connection is |

For each row, provide the exact JSON to add to jobs.json:
```json
"relatedPost": {
  "title": "exact blog post title",
  "url": "/blog/post-slug/",
  "blurb": "one sentence — what the reader gets from clicking this"
}
```

The `blurb` should be written from the reader's perspective standing on the job story page — what useful information will the blog post give them that the story doesn't already cover?

### Table B — Add inline link in blog post (blog → story)

| Blog post | Story to link | Where in the post | Suggested anchor text |
|---|---|---|---|
| `post-slug` | `area/job-slug` | H2 section name or sentence context | the specific words to hyperlink |

For each row, provide the exact markdown change:

**Current text:**
> `[exact sentence as it currently reads]`

**Updated text:**
> `[sentence with the link added — use standard markdown link syntax]`

Keep the link natural. If there's no sentence in the post where the link sits cleanly, say "no clean insertion point" and skip it.

---

## Step 6 — Priority order

Sort both tables by impact:

1. **Highest priority:** story has no `relatedPost` at all AND blog post has high impressions (drain cleaning cost, pipe burst, water heater issues)
2. **High:** story is in a core Bronx area (Mott Haven, Fordham, Riverdale, Tremont) and the blog post covers the same service
3. **Medium:** Westchester area stories with a clear topical match
4. **Lower:** connections that are relevant but where another story already covers the same pairing

---

## Step 7 — Implementation

After producing the tables, implement all the changes:

**For Table A** — update `src/data/jobs.json`:
- Read the file first
- Add the `relatedPost` field to each story identified
- Preserve all existing content exactly

**For Table B** — update each blog post `.md` file:
- Read the file first
- Make only the specific inline change identified
- Do not rewrite surrounding sentences

After all changes, run:
```bash
npm run build 2>&1 | tail -6
```

Confirm 0 schema errors and that page count increased or held.

---

## Step 8 — Summary report

End with:

```
INTERNAL LINK AUDIT — Vinny's Pipe Repair & Drain Cleaning
══════════════════════════════════════════════════════
Published stories scanned:   N
Blog posts scanned:          N
Story → blog links added:    N
Blog → story links added:    N
Already linked (skipped):    N

New link pairs:
  [area/story-slug] ↔ [/blog/post-slug/]
  ...

Build: PASS / FAIL
Schema: N errors
══════════════════════════════════════════════════════
```
