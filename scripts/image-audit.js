#!/usr/bin/env node
/**
 * Image Audit
 * ─────────────────────
 * Checks image health across jobs.json and all built HTML pages.
 *
 * Checks:
 *   ERROR — photo field in published jobs.json references a file that
 *           does not exist in public/images/
 *   ERROR — <img> tag in built HTML references a file that does not exist in dist/
 *   WARN  — <img> with empty alt text on content images
 *   WARN  — <img> with suspiciously short alt text (< 10 chars)
 *   WARN  — photo filename matches a non-SEO pattern (IMG_xxx, DSC_xxx, etc.)
 *
 * Usage:
 *   node scripts/image-audit.js          → full report
 *   node scripts/image-audit.js --ci     → exit 1 on any ERROR
 *   node scripts/image-audit.js --json   → write JSON report
 */

import { readFileSync, readdirSync, statSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, relative, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT      = join(__dirname, '..');
// Vercel adapter outputs static assets to dist/client/, fall back to dist/
const DIST      = existsSync(join(ROOT, 'dist/client')) ? join(ROOT, 'dist/client') : join(ROOT, 'dist');
const PUBLIC    = join(ROOT, 'public');
const CI        = process.argv.includes('--ci');
const JSON_MODE = process.argv.includes('--json');
const BAR       = '─'.repeat(72);

// "new" and "copy" only flag when followed by digits or nothing (not a hyphen+letters like "new-rochelle")
const BAD_FILENAME_RE = /^(IMG|DSC|DSCN|PXL|MVIMG|screenshot|photo|image|img|pic|picture|untitled|file|temp|tmp)[_\-\s]?\d*|^(new|copy)[_\s]?\d+/i;
const DECORATIVE_SRC_RE = /\/(favicon|logo|icon|sprite|badge|arrow|chevron|star|dot|bg-|background-)|logo\.(png|svg|webp|jpg|gif)$/i;

const jobsRaw = JSON.parse(readFileSync(join(ROOT, 'src/data/jobs.json'), 'utf8'));
const jobs    = (jobsRaw.jobs || []).filter(j => j.published !== false);

function walkHtml(dir) {
  const results = [];
  if (!existsSync(dir)) return results;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) results.push(...walkHtml(full));
    else if (entry.endsWith('.html')) results.push(full);
  }
  return results;
}

function walkImages(dir) {
  const results = new Set();
  if (!existsSync(dir)) return results;
  function walk(d) {
    for (const entry of readdirSync(d)) {
      const full = join(d, entry);
      if (statSync(full).isDirectory()) walk(full);
      else results.add('/' + relative(PUBLIC, full).replace(/\\/g, '/'));
    }
  }
  walk(dir);
  return results;
}

const publicImages = walkImages(join(PUBLIC, 'images'));
const issues = [];

// ─── Check jobs.json photo fields ────────────────────────────────────────────
for (const job of jobs) {
  const url = `/service-areas/${job.areaSlug}/${job.jobSlug}/`;
  if (job.photo) {
    const imgPath = job.photo.startsWith('/') ? job.photo : `/${job.photo}`;
    if (!publicImages.has(imgPath) && !existsSync(join(ROOT, 'public', imgPath))) {
      issues.push({ level: 'ERROR', page: url, msg: `job photo not found in public/: ${imgPath}` });
    }
    const fname = basename(imgPath).replace(/\.[^.]+$/, '');
    if (BAD_FILENAME_RE.test(fname)) {
      issues.push({ level: 'WARN', page: url, msg: `non-SEO photo filename: "${basename(imgPath)}" — rename to describe subject (e.g., electrical-panel-replacement-ridgewood.jpg)` });
    }
  }
}

// ─── Check built HTML images ─────────────────────────────────────────────────
if (existsSync(DIST)) {
  const htmlFiles = walkHtml(DIST);
  for (const file of htmlFiles) {
    const html = readFileSync(file, 'utf8');
    const relPage = '/' + relative(DIST, file).replace(/index\.html$/, '').replace(/\\/g, '/');

    const imgRe = /<img([^>]+)>/gi;
    let m;
    while ((m = imgRe.exec(html)) !== null) {
      const attrs = m[1];
      const srcMatch = attrs.match(/src="([^"]+)"|src='([^']+)'/i);
      const altMatch = attrs.match(/alt="([^"]*)"|alt='([^']*)'/i);

      if (!srcMatch) continue;
      const src = srcMatch[1] ?? srcMatch[2];
      const alt = altMatch ? (altMatch[1] ?? altMatch[2]) : null;

      // Skip external images
      if (src.startsWith('http') || src.startsWith('data:')) continue;

      // Skip decorative images
      if (DECORATIVE_SRC_RE.test(src)) continue;

      // Check file exists in dist
      const distImgPath = join(DIST, src);
      if (!existsSync(distImgPath)) {
        issues.push({ level: 'ERROR', page: relPage, msg: `img src not found in dist/: ${src}` });
      }

      // Check alt text
      if (alt === null || alt === '') {
        issues.push({ level: 'WARN', page: relPage, msg: `Content image missing alt text: src="${src}"` });
      } else if (alt.length < 10) {
        issues.push({ level: 'WARN', page: relPage, msg: `Alt text very short (${alt.length} chars): "${alt}" on src="${basename(src)}"` });
      }

      // Check filename quality
      const fname = basename(src).replace(/\.[^.]+$/, '');
      if (BAD_FILENAME_RE.test(fname)) {
        issues.push({ level: 'WARN', page: relPage, msg: `Non-SEO img filename: "${basename(src)}"` });
      }
    }
  }
} else {
  console.log('dist/ not found — skipping HTML image checks. Run build first.\n');
}

// ─── Output ───────────────────────────────────────────────────────────────────

const errors = issues.filter(i => i.level === 'ERROR');
const warns  = issues.filter(i => i.level === 'WARN');

console.log(`\nImage Audit`);
console.log(BAR);
console.log(`Jobs with photos: ${jobs.filter(j => j.photo).length}/${jobs.length}`);
console.log(`Errors: ${errors.length}  |  Warnings: ${warns.length}`);
console.log(BAR);

if (errors.length > 0) {
  console.log('\nERRORS:');
  for (const e of errors) console.log(`  ✗ [${e.page}] ${e.msg}`);
}
if (warns.length > 0) {
  console.log('\nWARNINGS:');
  for (const w of warns) console.log(`  ! [${w.page}] ${w.msg}`);
}

if (JSON_MODE) {
  mkdirSync(join(ROOT, 'data/audit-reports'), { recursive: true });
  const dateStr = new Date().toISOString().split('T')[0];
  const outPath = join(ROOT, `data/audit-reports/image-audit-${dateStr}.json`);
  writeFileSync(outPath, JSON.stringify(issues, null, 2));
  console.log(`\nJSON → ${outPath}`);
}

if (errors.length === 0 && warns.length === 0) {
  console.log('\nAll image checks passed.\n');
}

if (CI && errors.length > 0) process.exit(1);
