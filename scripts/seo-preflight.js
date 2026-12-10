#!/usr/bin/env node
/**
 * SEO Pre-flight Check
 * ─────────────────────────────
 * Scans every built HTML page in dist/ for critical technical SEO issues.
 * Must be run AFTER `astro build`.
 *
 * Checks:
 *   1. Missing <title> tag
 *   2. Empty or generic title
 *   3. Missing or empty <h1>
 *   4. Multiple <h1> tags on a single page
 *   5. Missing <link rel="canonical">
 *   6. Canonical not using production domain
 *   7. Accidental noindex on indexable pages
 *   8. Staging / localhost URLs in page content
 *   9. Broken internal links
 *  10. Sitemap file present in dist/
 *  11. robots.txt present in dist/
 *  12. Duplicate title tags across pages
 *  13. Duplicate canonical URLs across pages
 *
 * Usage:
 *   node scripts/seo-preflight.js          → full report
 *   node scripts/seo-preflight.js --ci     → exit 1 on any ERROR
 *   node scripts/seo-preflight.js --quiet  → errors only, no WARN
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
// Vercel adapter outputs static assets to dist/client/, fall back to dist/
const DIST = existsSync(join(__dirname, '../dist/client')) ? join(__dirname, '../dist/client') : join(__dirname, '../dist');

// ONBOARDING: Reads from business.json automatically
const business   = JSON.parse(readFileSync(join(__dirname, '../src/data/business.json'), 'utf8'));
const PROD_DOMAIN = business.url.replace(/\/$/, '');
const BAD_DOMAINS = ['localhost', '127.0.0.1', 'staging.', '.local', 'example.com'];

const CI    = process.argv.includes('--ci');
const QUIET = process.argv.includes('--quiet');

// Pages where noindex is intentional — skip that check
// Area pages with no job stories are auto-noindexed by the template until content exists (by design)
const NOINDEX_ALLOWED = [
  '404.html', '404/index.html', 'contact-success/index.html', 'privacy-policy/index.html',
  'service-areas/bronxville/index.html', 'service-areas/concourse/index.html',
  'service-areas/hawthorne/index.html', 'service-areas/hunts-point/index.html',
  'service-areas/morrisania/index.html', 'service-areas/new-rochelle/index.html',
  'service-areas/pleasantville/index.html', 'service-areas/soundview/index.html',
  'service-areas/tarrytown/index.html', 'service-areas/wakefield/index.html',
  'service-areas/white-plains/index.html', 'services/leak-detection/index.html',
];

// Pages to skip entirely
const SKIP_PAGES = ['sitemap', 'robots'];

const BAR = '─'.repeat(72);

// ─── Helpers ──────────────────────────────────────────────────────────────────

function walkHtml(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) results.push(...walkHtml(full));
    else if (entry.endsWith('.html')) results.push(full);
  }
  return results;
}

function get(html, re) {
  const m = html.match(re);
  return m ? m[1] : null;
}

function getAll(html, re) {
  const results = [];
  let m;
  const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
  while ((m = g.exec(html)) !== null) results.push(m[1] || m[0]);
  return results;
}

// ─── Build the set of valid dist/ paths for broken-link checking ───────────────

function buildValidPaths(distDir) {
  const paths = new Set();
  function walk(dir) {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      const rel  = '/' + relative(distDir, full).replace(/\\/g, '/');
      if (statSync(full).isDirectory()) {
        paths.add(rel + '/');
        walk(full);
      } else {
        paths.add(rel);
        if (entry === 'index.html') {
          const dirPath = rel.replace(/\/index\.html$/, '') || '/';
          paths.add(dirPath);
          paths.add(dirPath + '/');
        }
      }
    }
  }
  walk(distDir);
  return paths;
}

// ─── Per-page audit ───────────────────────────────────────────────────────────

function auditPage(html, relPath, validPaths) {
  const issues = [];
  // Also allow noindex on any direct service-areas hub page (1 path segment under service-areas/)
  // These are intentionally noindexed when they have no published job stories — by design
  const isServiceAreaHub = /^service-areas\/[^/]+\/index\.html$/.test(relPath);
  const isNoindexAllowed = NOINDEX_ALLOWED.some(p => relPath.endsWith(p)) || isServiceAreaHub;

  // 1. Title
  const title = get(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  if (!title || title.trim() === '') {
    issues.push({ sev: 'ERROR', check: 'title', msg: 'Missing or empty <title> tag' });
  } else if (/^\s*\|\s*.{3,40}\s*$/.test(title.trim())) {
    issues.push({ sev: 'ERROR', check: 'title', msg: `Generic title with no content: "${title.trim()}"` });
  }

  // 2. H1
  const h1s = getAll(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (h1s.length === 0) {
    issues.push({ sev: 'ERROR', check: 'h1', msg: 'No <h1> tag found' });
  } else if (h1s.length > 1) {
    issues.push({ sev: 'WARN', check: 'h1', msg: `Multiple <h1> tags (${h1s.length}) — should have exactly one` });
  }

  // 3. Canonical
  const canonical = get(html, /<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)
                 || get(html, /<link[^>]+href=["']([^"']+)["'][^>]*rel=["']canonical["']/i);
  if (!canonical) {
    issues.push({ sev: 'ERROR', check: 'canonical', msg: 'Missing <link rel="canonical">' });
  } else {
    const hasBadDomain = BAD_DOMAINS.some(d => canonical.includes(d));
    if (hasBadDomain) {
      issues.push({ sev: 'ERROR', check: 'canonical', msg: `Canonical uses non-production URL: "${canonical}"` });
    } else if (!canonical.startsWith(PROD_DOMAIN)) {
      issues.push({ sev: 'WARN', check: 'canonical', msg: `Canonical does not use production domain: "${canonical}"` });
    }
  }

  // 4. Accidental noindex
  if (!isNoindexAllowed) {
    const robots = get(html, /<meta[^>]+name=["']robots["'][^>]*content=["']([^"']+)["']/i)
                || get(html, /<meta[^>]+content=["']([^"']+)["'][^>]*name=["']robots["']/i);
    if (robots && /noindex/i.test(robots)) {
      issues.push({ sev: 'ERROR', check: 'noindex', msg: `Accidental noindex on indexable page: robots="${robots}"` });
    }
  }

  // 5. Staging / localhost URLs in content
  const hrefMatches = getAll(html, /href=["']([^"']+)["']/i);
  const srcMatches  = getAll(html, /src=["']([^"']+)["']/i);
  for (const url of [...hrefMatches, ...srcMatches]) {
    if (BAD_DOMAINS.some(d => url.includes(d))) {
      issues.push({ sev: 'ERROR', check: 'staging-url', msg: `Staging/localhost URL in page: "${url.slice(0, 80)}"` });
      break;
    }
  }

  // 6. Broken internal links
  const internalHrefs = hrefMatches.filter(h =>
    h.startsWith('/') && !h.startsWith('//') &&
    !h.startsWith('/images/') && !h.startsWith('/favicon') &&
    !h.startsWith('/apple-touch-icon') && !h.startsWith('/safari-pinned') &&
    !h.endsWith('.xml') && !h.endsWith('.txt') && !h.endsWith('.pdf') &&
    !h.endsWith('.png') && !h.endsWith('.ico') && !h.endsWith('.svg')
  );
  const seenBroken = new Set();
  for (const href of internalHrefs) {
    const path = href.split('?')[0].split('#')[0];
    if (!validPaths.has(path) && !validPaths.has(path + '/') && !validPaths.has(path.replace(/\/$/, ''))) {
      if (!seenBroken.has(path)) {
        seenBroken.add(path);
        issues.push({ sev: 'WARN', check: 'broken-link', msg: `Internal link to missing path: "${path}"` });
      }
    }
  }

  return issues;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

if (!existsSync(DIST)) {
  console.error('\nERROR: dist/ folder not found. Run `npx astro build` first.\n');
  process.exit(1);
}

const validPaths = buildValidPaths(DIST);
const htmlFiles  = walkHtml(DIST).filter(f => {
  const rel = relative(DIST, f);
  if (SKIP_PAGES.some(s => rel.startsWith(s))) return false;
  // Skip Astro redirect pages (intentional 301s from astro.config.mjs redirects)
  const html = readFileSync(f, 'utf8');
  if (html.includes('http-equiv="refresh"') && html.includes('Redirecting')) return false;
  return true;
});

const pageResults   = [];
const titlesSeen    = new Map();
const canonicalSeen = new Map();
let totalErrors = 0;
let totalWarns  = 0;

for (const file of htmlFiles) {
  const html   = readFileSync(file, 'utf8');
  const rel    = relative(DIST, file);
  const issues = auditPage(html, rel, validPaths);

  // Duplicate title check
  const title = get(html, /<title[^>]*>([\s\S]*?)<\/title>/i)?.trim();
  if (title && title !== '') {
    if (titlesSeen.has(title)) {
      issues.push({ sev: 'WARN', check: 'dup-title', msg: `Duplicate title (also on ${titlesSeen.get(title)}): "${title.slice(0, 60)}"` });
    } else {
      titlesSeen.set(title, rel);
    }
  }

  // Duplicate canonical check
  const canonical = get(html, /<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)
                 || get(html, /<link[^>]+href=["']([^"']+)["'][^>]*rel=["']canonical["']/i);
  if (canonical) {
    if (canonicalSeen.has(canonical)) {
      issues.push({ sev: 'WARN', check: 'dup-canonical', msg: `Duplicate canonical (also on ${canonicalSeen.get(canonical)}): "${canonical}"` });
    } else {
      canonicalSeen.set(canonical, rel);
    }
  }

  const errors = issues.filter(i => i.sev === 'ERROR').length;
  const warns  = issues.filter(i => i.sev === 'WARN').length;
  totalErrors += errors;
  totalWarns  += warns;

  if (issues.length > 0) pageResults.push({ rel, issues, errors, warns });
}

// Infrastructure checks
const infraIssues = [];
if (!existsSync(join(DIST, 'sitemap-index.xml')) && !existsSync(join(DIST, 'sitemap.xml'))) {
  infraIssues.push({ sev: 'ERROR', msg: 'No sitemap found in dist/ (expected sitemap-index.xml or sitemap.xml)' });
  totalErrors++;
}
if (!existsSync(join(DIST, 'robots.txt'))) {
  infraIssues.push({ sev: 'ERROR', msg: 'No robots.txt found in dist/' });
  totalErrors++;
}

// ─── Output ───────────────────────────────────────────────────────────────────

console.log(`\nSEO Pre-flight — ${business.name}`);
console.log(BAR);
console.log(`Pages scanned: ${htmlFiles.length}   Errors: ${totalErrors}   Warnings: ${totalWarns}`);
console.log(BAR);

if (infraIssues.length > 0) {
  console.log('\nINFRASTRUCTURE');
  for (const i of infraIssues) console.log(`  ${i.sev === 'ERROR' ? '✗' : '!'} ${i.msg}`);
}

const pagesWithErrors = pageResults.filter(p => p.errors > 0);
const pagesWithWarns  = pageResults.filter(p => p.errors === 0 && p.warns > 0);

if (pagesWithErrors.length > 0) {
  console.log(`\nERRORS — ${pagesWithErrors.length} page(s) with critical issues`);
  for (const p of pagesWithErrors) {
    console.log(`\n  ${p.rel}`);
    for (const i of p.issues.filter(x => x.sev === 'ERROR')) {
      console.log(`    ✗ [${i.check}] ${i.msg}`);
    }
  }
}

if (!QUIET && pagesWithWarns.length > 0) {
  console.log(`\nWARNINGS — ${pagesWithWarns.length} page(s) with non-critical issues`);
  for (const p of pagesWithWarns) {
    console.log(`\n  ${p.rel}`);
    for (const i of p.issues.filter(x => x.sev === 'WARN')) {
      console.log(`    ! [${i.check}] ${i.msg}`);
    }
  }
}

console.log('');
console.log(BAR);

if (totalErrors === 0 && totalWarns === 0) {
  console.log('PASS — All pre-flight checks clean.\n');
} else if (totalErrors === 0) {
  console.log(`PASS (with warnings) — ${totalWarns} warning(s) to review.\n`);
} else {
  console.log(`FAIL — ${totalErrors} error(s) must be fixed before deploying.\n`);
}

if (CI && totalErrors > 0) process.exit(1);
process.exit(0);
