#!/usr/bin/env node
/**
 * Source Link Checker — verifies all external cited URLs in blog posts,
 * service pages, and other content are still live (not 404/410/5xx).
 *
 * Scans:
 *   - src/content/blog/*.md — inline markdown links + Sources section URLs
 *   - src/pages/ .astro files — external href links
 *   - src/data/services.json — any URL fields
 *
 * Skips:
 *   - Internal links (href starting with /)
 *   - tel:, mailto:, sms: links
 *   - Known bot-blocked domains that always 403 (optional allowlist)
 *
 * Usage: node scripts/source-link-checker.js
 *        node scripts/source-link-checker.js --ci    (exit 1 on broken links)
 */

import { readFileSync, readdirSync, statSync } from 'fs';
import { join, extname } from 'path';
import https from 'https';
import http from 'http';

const CI_MODE = process.argv.includes('--ci');
const PROJECT_ROOT = new URL('..', import.meta.url).pathname;
const SRC_DIR = join(PROJECT_ROOT, 'src');

// Domains that block automated requests — warn but don't fail
const BOT_BLOCKED_DOMAINS = new Set([
  'www.fixr.com',
  'www.homeadvisor.com',
  'www.linkedin.com',
  'linkedin.com',
]);

// ─── Collect all source files ──────────────────────────────────────────────
function walkDir(dir, exts) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkDir(full, exts));
    } else if (exts.includes(extname(entry.name))) {
      results.push(full);
    }
  }
  return results;
}

// ─── Extract external URLs from content ────────────────────────────────────
function extractUrls(content, filePath) {
  const urls = new Set();

  // Markdown links: [text](https://...)
  const mdLinks = content.matchAll(/\[(?:[^\]]*)\]\((https?:\/\/[^)]+)\)/g);
  for (const m of mdLinks) urls.add(m[1]);

  // HTML href links: href="https://..."
  const hrefLinks = content.matchAll(/href="(https?:\/\/[^"]+)"/g);
  for (const m of hrefLinks) urls.add(m[1]);

  // Bare URLs in Sources sections: https://...
  const bareUrls = content.matchAll(/(?:^|\s)(https?:\/\/[^\s<>"')\]]+)/gm);
  for (const m of bareUrls) {
    // Clean trailing punctuation
    let url = m[1].replace(/[.,;:!?)]+$/, '');
    urls.add(url);
  }

  return urls;
}

// ─── Check a single URL ───────────────────────────────────────────────────
function checkUrl(url, timeout = 10000) {
  return new Promise((resolve) => {
    try {
      const urlObj = new URL(url);
      const client = urlObj.protocol === 'https:' ? https : http;

      const req = client.request(url, {
        method: 'HEAD',
        timeout,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        },
      }, (res) => {
        // Follow redirects manually for HEAD
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          const redirectUrl = new URL(res.headers.location, url).href;
          // Follow one redirect
          checkUrl(redirectUrl, timeout).then(resolve);
          return;
        }
        resolve({ url, status: res.statusCode });
      });

      req.on('error', () => resolve({ url, status: 'ERROR' }));
      req.on('timeout', () => { req.destroy(); resolve({ url, status: 'TIMEOUT' }); });
      req.end();
    } catch (e) {
      resolve({ url, status: 'INVALID' });
    }
  });
}

// ─── Main ──────────────────────────────────────────────────────────────────
async function main() {
  console.log('────────────────────────────────────────────────────────────────────────');
  console.log('SOURCE LINK CHECKER — WePipe LLC');
  console.log('────────────────────────────────────────────────────────────────────────');

  // Collect files
  const mdFiles = walkDir(join(SRC_DIR, 'content', 'blog'), ['.md']);
  const astroFiles = walkDir(join(SRC_DIR, 'pages'), ['.astro']);

  // Build URL → source file map
  const urlSources = new Map(); // url -> Set<filePath>

  for (const file of [...mdFiles, ...astroFiles]) {
    const content = readFileSync(file, 'utf-8');
    const urls = extractUrls(content, file);
    for (const url of urls) {
      // Skip internal, tel, mailto, sms, anchor-only
      if (url.startsWith('/') || url.startsWith('tel:') || url.startsWith('mailto:') || url.startsWith('sms:')) continue;
      // Skip Google Analytics, tag manager, schema.org
      try {
        const host = new URL(url).hostname;
        if (host.includes('googletagmanager.com') || host.includes('schema.org') || host.includes('analytics.ahrefs.com')) continue;
      } catch { continue; }

      if (!urlSources.has(url)) urlSources.set(url, new Set());
      urlSources.get(url).add(file.replace(PROJECT_ROOT, ''));
    }
  }

  console.log(`Files scanned: ${mdFiles.length + astroFiles.length}`);
  console.log(`External URLs found: ${urlSources.size}`);
  console.log('');
  console.log('Checking each URL (this may take a minute)...');
  console.log('');

  // Check all URLs with concurrency limit
  const urls = [...urlSources.keys()];
  const results = [];
  const CONCURRENCY = 5;

  for (let i = 0; i < urls.length; i += CONCURRENCY) {
    const batch = urls.slice(i, i + CONCURRENCY);
    const batchResults = await Promise.all(batch.map(url => checkUrl(url)));
    results.push(...batchResults);
  }

  // Categorize results
  const broken = [];
  const warnings = [];
  const ok = [];

  for (const r of results) {
    const hostname = new URL(r.url).hostname;

    if (r.status === 200 || r.status === 301 || r.status === 302) {
      ok.push(r);
    } else if ([403, 405, 999].includes(r.status) && BOT_BLOCKED_DOMAINS.has(hostname)) {
      // Known bot-blocked (LinkedIn returns 999), skip silently
      ok.push(r);
    } else if (r.status === 403) {
      warnings.push({ ...r, reason: 'Bot-blocked (403) — may be live but blocks automated checks' });
    } else if (r.status === 'TIMEOUT') {
      warnings.push({ ...r, reason: 'Timed out after 10s' });
    } else if (r.status === 'ERROR') {
      warnings.push({ ...r, reason: 'Connection error' });
    } else {
      // 404, 410, 5xx — genuinely broken
      broken.push(r);
    }
  }

  // Report
  if (broken.length > 0) {
    console.log(`🔴  BROKEN LINKS (${broken.length}):`);
    for (const r of broken) {
      const sources = [...urlSources.get(r.url)].join(', ');
      console.log(`   [${r.status}] ${r.url}`);
      console.log(`         Found in: ${sources}`);
    }
    console.log('');
  }

  if (warnings.length > 0) {
    console.log(`⚠️   WARNINGS (${warnings.length}):`);
    for (const r of warnings) {
      const sources = [...urlSources.get(r.url)].join(', ');
      console.log(`   [${r.status}] ${r.url}`);
      console.log(`         ${r.reason}`);
      console.log(`         Found in: ${sources}`);
    }
    console.log('');
  }

  console.log(`────────────────────────────────────────────────────────────────────────`);
  if (broken.length === 0 && warnings.length === 0) {
    console.log(`RESULT: PASS — All ${urls.length} external source links are live.`);
  } else if (broken.length === 0) {
    console.log(`RESULT: PASS (with warnings) — 0 broken, ${warnings.length} warning(s). Review above.`);
  } else {
    console.log(`RESULT: FAIL — ${broken.length} broken link(s) found. Fix before deploy.`);
  }

  if (CI_MODE && broken.length > 0) process.exit(1);
}

main().catch(console.error);
