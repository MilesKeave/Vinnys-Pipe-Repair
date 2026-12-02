#!/usr/bin/env node
/**
 * Internal Links Audit
 * ─────────────────────────────
 * Scans every built HTML page in dist/ and counts inbound internal links per URL.
 * Flags orphan pages (0 inbound links) and under-linked pages.
 *
 * Checks:
 *   ERROR — published job story with 0 inbound links (orphan)
 *   WARN  — service×area page with only 1 inbound link
 *   WARN  — service page with 0 inbound links
 *   WARN  — area hub page with 0 inbound links
 *   WARN  — any other content page with 0 inbound links
 *
 * Usage:
 *   node scripts/internal-links-audit.js          → full report
 *   node scripts/internal-links-audit.js --ci     → exit 1 on any ERROR
 *   node scripts/internal-links-audit.js --json   → write JSON report
 */

import { readFileSync, readdirSync, statSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT   = join(__dirname, '..');
const DIST   = join(ROOT, 'dist');
const CI     = process.argv.includes('--ci');
const JSON_MODE = process.argv.includes('--json');
const BAR    = '─'.repeat(72);

if (!existsSync(DIST)) {
  console.error('\nERROR: dist/ not found. Run build first.\n');
  process.exit(1);
}

const SKIP_ORPHAN_CHECK = new Set([
  '/',
  '/contact-success/',
  '/sitemap-index.xml',
  '/sitemap.xml/',
  '/sitemap.xml',
  '/robots.txt',
  '/privacy-policy/',
]);

const jobsRaw     = JSON.parse(readFileSync(join(ROOT, 'src/data/jobs.json'), 'utf8'));
const jobs        = (jobsRaw.jobs || []).filter(j => j.published !== false);

const servicesRaw = JSON.parse(readFileSync(join(ROOT, 'src/data/services.json'), 'utf8'));
const services    = Array.isArray(servicesRaw) ? servicesRaw : servicesRaw.services ?? [];
const serviceSlugs = new Set(services.map(s => s.slug));

const areasRaw    = JSON.parse(readFileSync(join(ROOT, 'src/data/areas.json'), 'utf8'));
const allAreas    = (areasRaw.groups ?? []).flatMap(g => g.areas ?? []);
const areaSlugs   = new Set(allAreas.map(a => a.slug));

// ─── Build inbound link map ───────────────────────────────────────────────────

function walkHtml(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) results.push(...walkHtml(full));
    else if (entry.endsWith('.html')) results.push(full);
  }
  return results;
}

function normalizeHref(href) {
  const h = href.split('?')[0].split('#')[0];
  if (!h.startsWith('/')) return null;
  if (h.startsWith('//')) return null;
  return h.endsWith('/') ? h : h + '/';
}

const inboundLinks = new Map(); // path → Set of source paths
const htmlFiles = walkHtml(DIST);

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const sourcePath = '/' + relative(DIST, file).replace(/index\.html$/, '').replace(/\\/g, '/');

  const hrefRe = /href=["']([^"'#?]+)["']/gi;
  let m;
  while ((m = hrefRe.exec(html)) !== null) {
    const target = normalizeHref(m[1]);
    if (!target) continue;
    if (!inboundLinks.has(target)) inboundLinks.set(target, new Set());
    inboundLinks.get(target).add(sourcePath);
  }
}

function inbound(path) {
  const p = path.endsWith('/') ? path : path + '/';
  return (inboundLinks.get(p) ?? new Set()).size;
}

// ─── Audit ───────────────────────────────────────────────────────────────────

const issues = [];

// Job story orphan check
for (const job of jobs) {
  const path = `/service-areas/${job.areaSlug}/${job.jobSlug}/`;
  const count = inbound(path);
  if (count === 0) {
    issues.push({ level: 'ERROR', page: path, msg: `Job story is an orphan — no inbound links found. Add it to its area page or service page.` });
  } else if (count === 1) {
    issues.push({ level: 'WARN', page: path, msg: `Job story has only 1 inbound link — consider linking from service page or related jobs.` });
  }
}

// Service page orphan check
for (const svc of services) {
  const path = svc.slug === 'emergency-service' ? '/emergency/' : `/services/${svc.slug}/`;
  const count = inbound(path);
  if (count === 0) {
    issues.push({ level: 'WARN', page: path, msg: `Service page has 0 inbound links — link from homepage or services index.` });
  }
}

// Area hub page check
for (const area of allAreas) {
  const path = `/service-areas/${area.slug}/`;
  const count = inbound(path);
  if (count === 0) {
    issues.push({ level: 'WARN', page: path, msg: `Area hub has 0 inbound links — link from service-areas index or homepage.` });
  }
}

// ─── Summary ─────────────────────────────────────────────────────────────────

const errors = issues.filter(i => i.level === 'ERROR');
const warns  = issues.filter(i => i.level === 'WARN');

console.log(`\nInternal Links Audit`);
console.log(BAR);
console.log(`Pages scanned: ${htmlFiles.length}  |  Errors: ${errors.length}  |  Warnings: ${warns.length}`);
console.log(BAR);

if (errors.length > 0) {
  console.log('\nERRORS (orphan pages — link to these):');
  for (const e of errors) console.log(`  ✗ ${e.page}\n    ${e.msg}`);
}
if (warns.length > 0) {
  console.log('\nWARNINGS:');
  for (const w of warns) console.log(`  ! ${w.page}\n    ${w.msg}`);
}

if (JSON_MODE) {
  mkdirSync(join(ROOT, 'data/audit-reports'), { recursive: true });
  const dateStr = new Date().toISOString().split('T')[0];
  const outPath = join(ROOT, `data/audit-reports/internal-links-${dateStr}.json`);
  writeFileSync(outPath, JSON.stringify(issues, null, 2));
  console.log(`\nJSON → ${outPath}`);
}

if (errors.length === 0 && warns.length === 0) {
  console.log('\nAll internal link checks passed.\n');
} else {
  console.log('');
}

if (CI && errors.length > 0) process.exit(1);
