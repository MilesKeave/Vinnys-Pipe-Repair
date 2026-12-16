# Trust & Local Ranking — Manual Todo
# Items that require Vinny's input or manual action outside the codebase

---

## 1. License number — HIGHEST PRIORITY

**What to do:** Add Vinny's NYC master plumber license number to `src/data/business.json`.

The about page currently only says "Fully Insured." Building owners vetting a plumber for boiler replacement, sewer work, or gas line jobs will check for a license number. Without it on the site, there's no way to verify the credential.

The homepage schema already has a `hasCredential` block commented out waiting for this:

```json
// "hasCredential": [
//   { "@type": "EducationalOccupationalCredential", "credentialCategory": "license", "name": business.license }
// ],
```

**Steps:**
1. Get the master plumber license number from Vinny — it should be on his DOB registration
2. Add to `src/data/business.json`:
   ```json
   "license": "NYC Master Plumber License",
   "licenseId": "MPXXXX",
   "licenseUrl": "https://www.nyc.gov/site/buildings/index.page"
   ```
3. Uncomment the `hasCredential` block in `src/pages/index.astro`
4. Add license display to the about page and footer — something like: "NYC Master Plumber License #XXXX · Fully Insured"

---

## 2. Apple Maps listing — citation gap

**What to do:** Claim or create the Apple Maps listing.

Bronx building owners on iPhone use Apple Maps. The business has Yelp, Angi, HomeAdvisor, and Thumbtack in `sameAs`, but Apple Maps is missing.

**Steps:**
1. Go to: https://mapsconnect.apple.com
2. Sign in with Apple ID
3. Search for "Vinny's Pipe Repair & Drain Cleaning" in the Bronx
4. If listing exists: claim it and verify
5. If not: create it
6. NAP must match `business.json` exactly:
   - Name: `Vinny's Pipe Repair & Drain Cleaning`
   - Phone: `(646) 938-4496`
   - Website: `https://www.vinnyspiperepairdraincleaning.com`
   - Service area: Bronx + Westchester (no street address needed for SAB)
7. After claiming, add the Apple Maps URL to `sameAs` in `business.json`

---

## 4. Bing Places listing — citation gap

**What to do:** Claim or create the Bing Places listing.

**Steps:**
1. Go to: https://www.bingplaces.com
2. Sign in with Microsoft account
3. Search for the business — it may already exist as an auto-generated listing
4. Claim and verify (phone verification or postcard)
5. NAP must match exactly (same as above)
6. After claiming, add the Bing Places URL to `sameAs` in `business.json`

---

## 5. Google reviews — single biggest local ranking lever

**What to do:** Ask every customer for a review the same day the job is done.

Review request link (copy this into every follow-up text/call):
```
https://g.page/r/CSzAmj1mHjabEAI/review
```

**Script (text message after job):**
> "Thanks for letting me work on that today. If you have 60 seconds, a Google review helps a lot — it's how people find me: [link]. Appreciate it."

Target: 25–30 reviews. Most Bronx plumber competitors have fewer. This is the highest-leverage ranking action that doesn't involve the website at all.

---

## 6. GBP Q&A seeding

**What to do:** Seed 7 pre-written Q&As into the Google Business Profile.

Full copy is at: `_control/gbp-qa-todo.md`

Takes about 20 minutes. Do it in one sitting. Instructions are at the top of that file.

---

## 7. GBP post cadence — 12 new blog posts ready

**What to do:** Post each of the 12 new blog posts to GBP within 48 hours of that post going live on the site.

For each post:
- Upload the job photo from the post's `photo` field
- Write 2 sentences: what the topic is + one specific Bronx detail
- Name the service explicitly (boiler, drains, pipe, water heater — not vague)
- Set "Learn more" button to the blog post URL

The GBP algorithm rewards consistent posting velocity (2/week), not bursts. Roll out posts 2 per week and post to GBP same day each one goes live.

---

## 8. BBB listing (optional, lower priority)

The Better Business Bureau listing adds a trust signal for property managers and building owners evaluating contractors for larger jobs (boiler replacement, sewer excavation). Accreditation is optional and paid; just claiming the free profile and keeping it accurate is enough for the citation benefit.

**Steps:**
1. Go to https://www.bbb.org/en-us/for-businesses
2. Search for existing listing or create one
3. NAP must match exactly

