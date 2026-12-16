#!/usr/bin/env node
/**
 * link-checker.js — Dead Link Scanner
 * ─────────────────────────────────────
 * Crawls every HTML page in dist/, extracts all internal <a href> links,
 * and verifies each destination exists in dist/. Reports broken links
 * (links that would return 404 in production).
 *
 * Usage: node scripts/link-checker.js [--ci]
 * --ci: exit 1 if any broken links found (use in pre-deploy to block)
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/client', import.meta.url).pathname;
const CI   = process.argv.includes('--ci');

const EXTERNAL_PREFIXES = [
  'http://', 'https://', 'mailto:', 'tel:', '#', 'javascript:', 'data:',
];

const ASSET_EXTENSIONS = new Set([
  '.css', '.js', '.mjs', '.ts',
  '.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif', '.svg', '.ico',
  '.woff', '.woff2', '.ttf', '.eot', '.otf',
  '.pdf', '.zip', '.xml', '.txt', '.json', '.map', '.mp4', '.mp3',
]);

const SKIP_SOURCE_PATHS = new Set(['/404/', '/404', '/404.html']);

const BAR = '─'.repeat(68);

function walkHtml(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walkHtml(full, files);
    } else if (entry.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

function fileToUrlPath(file) {
  return file
    .replace(DIST, '')
    .replace(/\/index\.html$/, '/')
    .replace(/\.html$/, '/');
}

function extractHrefs(html) {
  const hrefs = [];
  const re = /href=["']([^"'\s>]+)["']/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    hrefs.push(m[1]);
  }
  return hrefs;
}

function isInternalPageLink(href) {
  if (!href) return false;
  for (const p of EXTERNAL_PREFIXES) {
    if (href.startsWith(p)) return false;
  }
  if (!href.startsWith('/')) return false;
  const path = href.split('?')[0].split('#')[0];
  const dot = path.lastIndexOf('.');
  if (dot !== -1) {
    const ext = path.slice(dot);
    if (ASSET_EXTENSIONS.has(ext)) return false;
  }
  return true;
}

function existsInDist(href) {
  const target = href.split('?')[0].split('#')[0];
  if (!target || target === '/') return true;

  const candidates = [
    join(DIST, target, 'index.html'),
    join(DIST, target.replace(/\/$/, ''), 'index.html'),
    join(DIST, target),
    join(DIST, target + '.html'),
  ];
  return candidates.some(c => existsSync(c));
}

// ── Main ─────────────────────────────────────────────────────────────────

if (!existsSync(DIST)) {
  console.error(`\nERROR: dist/ not found. Run the build before running link-checker.\n`);
  process.exit(CI ? 1 : 0);
}

const htmlFiles = walkHtml(DIST);
console.log(`\nLink Checker\n${BAR}`);
console.log(`Scanning ${htmlFiles.length} built pages for broken internal links...\n`);

const broken  = [];
const seen    = new Set();
let totalLinks = 0;

for (const file of htmlFiles) {
  const sourcePath = fileToUrlPath(file);

  if (SKIP_SOURCE_PATHS.has(sourcePath) || SKIP_SOURCE_PATHS.has(sourcePath.replace(/\/$/, ''))) {
    continue;
  }

  const html  = readFileSync(file, 'utf-8');
  const hrefs = extractHrefs(html);

  for (const href of hrefs) {
    if (!isInternalPageLink(href)) continue;

    const target = href.split('#')[0] || '/';
    if (!target || target === '/') continue;

    totalLinks++;
    const key = `${sourcePath}→${target}`;
    if (seen.has(key)) continue;
    seen.add(key);

    if (!existsInDist(target)) {
      broken.push({ source: sourcePath, href: target });
    }
  }
}

console.log(`Checked ${totalLinks} unique internal links across ${htmlFiles.length} pages.\n`);

if (broken.length === 0) {
  console.log('RESULT: PASS — No broken internal links found.\n');
  process.exit(0);
}

const bySource = {};
for (const { source, href } of broken) {
  if (!bySource[source]) bySource[source] = [];
  bySource[source].push(href);
}

console.log(`RESULT: FAIL — ${broken.length} broken link(s) found:\n`);
for (const [source, hrefs] of Object.entries(bySource).sort()) {
  console.log(`  ${source}`);
  for (const href of hrefs) {
    console.log(`    → ${href}  [404]`);
  }
}
console.log('');
console.log(`Fix: remove or update each broken href, rebuild, and re-run.\n`);

process.exit(CI ? 1 : 0);
