# answerBox Quality Audit

Evaluates every published job story's `answerBox` against the headline to enforce the first-sentence standard from CLAUDE.md Section 29. AI-evaluated — no script can do this.

**What passes:** sentence 1 directly answers the `headline` question, standalone.
**What fails:** sentence 1 sets context, describes the subject, or delays the answer.

---

## Step 1 — Read the data

```bash
cd /Users/mileskeaveny/SEOManagedWebsites/VinnysPipeRepair/vinny-site
```

Read `src/data/jobs.json`. Extract all entries where `published !== false`. For each, record:
- `areaSlug` + `jobSlug` (for identifying the entry)
- `headline`
- `answerBox` (full text)
- Sentence 1 of `answerBox` (everything up to the first `.`)

---

## Step 2 — Evaluate each entry

For each published job story, evaluate the pair:

**Test:** Does sentence 1 of `answerBox` directly answer the `headline` question?

Apply this strictly:

### PASS patterns
- `"How do you [X]?"` → sentence 1 starts with `"You [do X] by..."` or `"To [X], you..."` or `"[X] is done by..."`
- `"Why does [X] happen?"` → sentence 1 starts with `"[X] happens because..."` or `"[Subject] [verbs] because..."`
- `"What causes [X]?"` → sentence 1 names the cause directly
- `"When should [X] be done?"` → sentence 1 states the condition directly
- `"What goes into [X]?"` → sentence 1 names the key elements

### FAIL patterns (context-first)
- Starts with `"In [area]'s [building type]..."` — sets location context before answering
- Starts with `"[Area] homes..."` — describes the subject, not the answer
- Starts with `"A [building type] in [area]..."` — describes the subject, not the answer
- Opens with general facts about the Bronx, Westchester, building type, or service without answering the question

---

## Step 3 — Output the report

### Summary line
```
answerBox audit: [N] published stories — [N] PASS · [N] FAIL · [N] WARN
```

### FAIL entries (fix before next publish cycle)

For each failed entry:

**`[areaSlug]/[jobSlug]`**
Headline: `"[headline]"`
Sentence 1: `"[sentence 1]"`
Failure: [failure pattern — context-first / subject-first / delays answer / other]
Fix: `"[rewritten sentence 1 that directly answers the question]"`

Keep the fix short — one sentence only. It must pass the test: strip everything else, does this sentence alone answer the headline?

### WARN entries (review — borderline cases)

For entries where the answer is present but buried after an opener:

**`[areaSlug]/[jobSlug]`**
Issue: [brief description]
Suggested improvement: [tightened version]

### PASS entries

List as a single table — no detail needed:
```
PASS  mott-haven/drain-cleaning-main-line-blockage
PASS  fordham/pipe-repair-galvanized-two-family
...
```

---

## Step 4 — Summary verdict

After the full list:

If 0 FAIL: `✅ All answerBoxes pass the first-sentence test.`

If FAILs exist:
```
⚠️  [N] job stories fail the first-sentence test.
These must be fixed before their scheduled GBP post date.
Edit src/data/jobs.json — replace only the first sentence of the answerBox field.
Do not change the rest of the entry.
```

---

## Formatting rules

- Use the exact `areaSlug/jobSlug` identifier for every entry — not the title
- The "Fix" line is one sentence only — no longer
- Do not rewrite the entire answerBox — first sentence only
- If an entry is PASS, do not add commentary — just list it
- Total response should fit within 800 words unless there are more than 8 FAILs

---

## When to run

- Before every production deploy (called from `/pre-deploy` as Step 8)
- After writing any new job story (verify before setting `published: true`)
- Monthly review of existing stories

---

## Key standard (from CLAUDE.md Section 29)

> The first sentence of every answerBox must directly answer the headline question.
>
> Strip test: remove everything after the first sentence. Does that sentence alone answer the headline? If no — rewrite it.

This matters for AI Overviews. ChatGPT, Perplexity, and Google extract the first clear answer statement. A context-first opener sends them elsewhere.
