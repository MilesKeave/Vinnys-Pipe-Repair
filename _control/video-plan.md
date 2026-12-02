# Video Plan — Vinny's Pipe Repair

**Collected:** 23 videos from Google Drive folder `1psltjaM8lql5a6_7kEnJ01xtTnv6LkTR`
**Date inventoried:** 2026-11-27

All original files remain in Google Drive — do not delete them.
Outcomes are not mutually exclusive. Many videos qualify for multiple uses.

---

## Outcome A — GBP Video Posts (upload directly to GBP)

GBP accepts: MOV/MP4 up to 75MB, 30 seconds max. Short, direct footage of real work performs best.

**Ready now — small files, upload directly:**

| File | Size | What to Post As |
|------|------|----------------|
| IMG_4583.mov | 2.7MB | Short clip — post as job in progress |
| IMG_1291.mov (×2 — duplicates) | 4.4MB each | Use one copy, discard other |
| IMG_0035.mov | 4.4MB | Job in progress clip |
| IMG_1328.mov | 5.8MB | Post with job story context |
| IMG_1072.mov | 7.6MB | Post with service description |
| 1C5B9F16...segment_video_2.mp4 | 8MB | MP4 — post directly |
| IMG_1295.mov | 9.5MB | Job in progress |
| IMG_0829.mov | 15.8MB | Post with job story context |

**GBP post copy formula for each:**
> "[What the video shows] in [neighborhood], [borough]. [One specific detail — material, building type, service]. Call (646) 938-4496 for same-day service."
> Button: "Learn more" → link to nearest matching job story

**To post:** Upload via GBP dashboard → Add update → Photo/video. Post 1–2 per week, not all at once.

---

## Outcome B — YouTube → Site Embed

Large videos need YouTube first (we can't serve 300MB+ MOV files from Vercel).
Once on YouTube, embed the player on the matching job story page for strong E-E-A-T signal.

**Upload these to YouTube (Vinny or Miles does the upload):**

| File | Drive ID | Size | Likely Content | Embed On |
|------|----------|------|----------------|----------|
| IMG_0884.MOV | 1SX5OmXxkm5-5jAn999YX9Rwb2Q2UD1Xc | 57MB | Unknown | TBD after viewing |
| IMG_6515.MOV | 1zxbcXDRQrAxtLDdZcTmu72XpEVzHhKc3 | 59MB | Unknown | TBD |
| IMG_5594.MOV | 1-9w5_yrE3Pn3oQOzK5uzpGqGbvcLXXwH | 108MB | Unknown | TBD |
| IMG_0654.MOV | 13PgG31frRaLJTHws3lv6Dzml5qzCafsG | 117MB | Unknown | TBD |
| IMG_6403.MOV | 1o7mHw6N5K3in1l_d02DiQyXpHUTj565b | 135MB | Unknown | TBD |
| IMG_0086.MOV | 1bRe3BfLQncnFSPO14LpLFbpHXxy_eSPR | 179MB | Unknown | TBD |
| FullSizeRender.mov | 1Ce5e1NY-TQNREWoL4ErYSPF_95AEBueh | 276MB | Unknown | TBD |
| IMG_6128.MOV | 1lLmNwVmFyR6bCwHGHcLEhlunaZh74IvS | 303MB | Unknown | TBD |
| IMG_6205.MOV | 1n6wfQ8tiWY2oZeVZqAU7OSa8QF6j1FlB | 307MB | Unknown | TBD |
| IMG_0919.MOV | 1WrxMszPt7EFRnmWU3k6Ex9rSXHs4ajxO | 367MB | Unknown | TBD |
| IMG_0925.MOV | 19WpqcIM15thqi9wbhKOmlIXQ5TBO8KuW | 389MB | Unknown | TBD |
| IMG_1016.MOV | 19tNEpb8unGy7YA1MCyh5iw5fhhZNjHIs | 527MB | Unknown | TBD |
| IMG_0924.MOV | 1Ykjf_-ZYDTW1Vndzc0Rxi6Ov0f4Fw4f4 | 537MB | Unknown | TBD |
| IMG_0920.MOV | 1eTKRbJ02hrOM735SUheibJpaBxUHF5qH | 589MB | Unknown | TBD |

**YouTube upload instructions for Vinny:**
1. Go to youtube.com → Your channel → Upload
2. Title format: `[Service] in [Neighborhood], Bronx — Vinny's Pipe Repair`
3. Description: paste job story answerBox + link to job story page
4. Set to Public
5. Send Miles the YouTube URL after upload

**Once URLs are received:** embed player on the matching job story page, add `VideoObject` schema.

---

## Outcome C — Thumbnail Extraction

Extract a still frame from each video to use as a job story photo when no still photo exists for that job.

**Videos where thumbnail extraction is most valuable:**

| File | Reason |
|------|--------|
| IMG_0829.mov | May show unique job not covered by existing photos |
| IMG_0086.MOV | Large file — likely significant job footage |
| FullSizeRender.mov | Custom filename suggests intentional capture |
| Any video whose job has no matching photo in public/images/jobs/ | Cover the gap |

**Extraction method:**
```bash
# Install ffmpeg if needed: brew install ffmpeg
# Extract frame at 2 seconds:
ffmpeg -ss 2 -i INPUT.mov -vframes 1 -q:v 2 OUTPUT.jpg
```
Rename with SEO filename pattern: `[area]-[service]-[detail].jpg`

---

## Overlap Matrix (videos that qualify for multiple outcomes)

| File | GBP Post | YouTube | Thumbnail |
|------|----------|---------|-----------|
| IMG_1291.mov | ✅ | — | ✅ |
| IMG_0035.mov | ✅ | — | ✅ |
| IMG_1328.mov | ✅ | — | ✅ |
| IMG_1072.mov | ✅ | — | ✅ |
| 1C5B9F16...mp4 | ✅ | — | ✅ |
| IMG_1295.mov | ✅ | — | ✅ |
| IMG_0829.mov | ✅ | ✅ | ✅ |
| IMG_0884.MOV | — | ✅ | ✅ |
| IMG_6128.MOV | — | ✅ | ✅ |
| IMG_6205.MOV | — | ✅ | ✅ |
| IMG_0919.MOV | — | ✅ | ✅ |
| IMG_0920.MOV | — | ✅ | ✅ |

---

## Priority Order When Ready to Execute

1. **GBP small videos first** — immediate local SEO signal, no editing required, 1–2/week cadence
2. **Thumbnail extraction** — before YouTube upload, so we can close any job story photo gaps
3. **YouTube uploads** — Vinny uploads, then Claude embeds + adds VideoObject schema

---

## Notes
- Drive folder is the master storage — all 23 originals safe there
- Do not host raw MOV files on Vercel (too large, wrong format for web)
- GBP video best practices: short clips of actual work, natural lighting, no music needed
- YouTube title/description should reinforce the same keywords as the matching job story
