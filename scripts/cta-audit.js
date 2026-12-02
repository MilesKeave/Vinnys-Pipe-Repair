#!/usr/bin/env node
/**
 * CTA Audit — checks every .astro page file for conversion coverage.
 *
 * Checks per page:
 *   - Phone (tel:) link present
 *   - Email (mailto:) or /contact link present
 *   - Strong CTA button (btn-call-lg / btn-call-xl)
 *   - Multiple phone links (hero + bottom = 2+ occurrences)
 *   - Mid-page inline CTA on long-form pages
 *
 * Usage:
 *   node scripts/cta-audit.js
 *   node scripts/cta-audit.js --json
 */

import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const JSON_MODE = process.argv.includes('--json');
const PROJECT_ROOT = join(__dirname, '..');
const PAGES_DIR = join(PROJECT_ROOT, 'src/pages');

const SKIP_SLUGS = ['404.astro', 'sitemap.xml.ts', 'robots.txt.ts'];
const NO_STRONG_CTA_REQUIRED = ['contact.astro', 'contact-success.astro', 'privacy-policy.astro'];
const LONG_FORM_PATTERNS = [/blog\/\[slug\]/, /service-areas\/\[area\]\/\[slug\]/];

function walk(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) results.push(...walk(full));
    else if (entry.endsWith('.astro') && !SKIP_SLUGS.includes(entry)) results.push(full);
  }
  return results;
}

function auditFile(filePath) {
  const src = readFileSync(filePath, 'utf8');
  const rel = relative(PAGES_DIR, filePath);

  const telCount   = (src.match(/href="tel:|href=\{`tel:/g) || []).length;
  const emailCount = (src.match(/href="mailto:|href=\{`mailto:|href="\/contact|href='\/contact|href=`\/contact/g) || []).length
                   + (src.match(/class="btn-email/g) || []).length;
  const strongCta  = /btn-call-lg|btn-call-xl/.test(src);
  const midPageCta = /Ready to book\?|mid.*cta|inline.*CTA/i.test(src);
  const isLongForm = LONG_FORM_PATTERNS.some(p => p.test(rel));

  const pageFile = rel.split('/').pop();
  const skipStrongCta = NO_STRONG_CTA_REQUIRED.includes(pageFile);

  const issues = [];
  let score = 0;

  if (telCount === 0) {
    issues.push({ sev: 'FAIL', msg: 'No phone (tel:) link' });
  } else {
    score += 1;
    if (telCount >= 2) score += 1;
  }

  if (emailCount === 0) {
    issues.push({ sev: 'FAIL', msg: 'No email / contact link or btn-email button' });
  } else {
    score += 1;
  }

  if (!skipStrongCta && !strongCta) {
    issues.push({ sev: 'WARN', msg: 'No strong CTA button (btn-call-lg or btn-call-xl)' });
  } else if (!skipStrongCta) {
    score += 1;
  }

  if (isLongForm && !midPageCta) {
    issues.push({ sev: 'WARN', msg: 'Long-form page missing mid-page inline CTA' });
  }

  const maxScore = skipStrongCta ? 3 : 4;
  const pct = Math.round((score / maxScore) * 100);

  return { rel, telCount, emailCount, strongCta, midPageCta, issues, score, maxScore, pct };
}

const files = walk(PAGES_DIR);
const results = files.map(auditFile);
const fails = results.filter(r => r.issues.some(i => i.sev === 'FAIL'));
const warns = results.filter(r => r.issues.some(i => i.sev === 'WARN') && !r.issues.some(i => i.sev === 'FAIL'));
const clean = results.filter(r => r.issues.length === 0);

console.log(`\nCTA Audit — ${files.length} pages`);
console.log(`  Clean: ${clean.length}  |  Warnings: ${warns.length}  |  Failures: ${fails.length}\n`);

if (fails.length > 0) {
  console.log('FAILURES (missing required CTAs):');
  for (const r of fails) {
    console.log(`  ${r.rel}`);
    for (const i of r.issues.filter(x => x.sev === 'FAIL')) {
      console.log(`    ✗ ${i.msg}`);
    }
  }
  console.log('');
}

if (warns.length > 0) {
  console.log('WARNINGS:');
  for (const r of warns) {
    console.log(`  ${r.rel}`);
    for (const i of r.issues.filter(x => x.sev === 'WARN')) {
      console.log(`    ! ${i.msg}`);
    }
  }
  console.log('');
}

if (JSON_MODE) {
  const dateStr = new Date().toISOString().split('T')[0];
  const outPath = join(PROJECT_ROOT, `data/cta-audit-${dateStr}.json`);
  writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log(`JSON → ${outPath}`);
}
