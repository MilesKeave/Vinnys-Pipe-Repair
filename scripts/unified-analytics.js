#!/usr/bin/env node
/**
 * Unified Analytics Dashboard
 * ─────────────────────────────────────────────
 * Combines the most recent GA4 and GSC data files into a single
 * actionable weekly summary.
 *
 * Usage:
 *   node scripts/unified-analytics.js
 *
 * Requires ga4-pull.js and gsc-pull.js to have run first.
 * Reads the most recent files from data/ga4-weekly-*.json and data/gsc-weekly-*.json.
 */

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT = join(__dirname, '..');
const DATA = join(ROOT, 'data');
const BAR  = '─'.repeat(72);

function latestFile(pattern) {
  if (!existsSync(DATA)) return null;
  const files = readdirSync(DATA)
    .filter(f => f.startsWith(pattern) && f.endsWith('.json'))
    .sort()
    .reverse();
  return files.length ? join(DATA, files[0]) : null;
}

const business = JSON.parse(readFileSync(join(ROOT, 'src/data/business.json'), 'utf8'));

const ga4File = latestFile('ga4-weekly-');
const gscFile = latestFile('gsc-weekly-');

if (!ga4File && !gscFile) {
  console.error('\nNo analytics data found. Run ga4-pull.js and gsc-pull.js first.\n');
  process.exit(1);
}

const ga4 = ga4File ? JSON.parse(readFileSync(ga4File, 'utf8')) : null;
const gsc = gscFile ? JSON.parse(readFileSync(gscFile, 'utf8')) : null;

console.log(`\nWeekly Analytics — ${business.name}`);
console.log(BAR);
if (ga4) console.log(`GA4 data: ${ga4.dateRange.startDate} → ${ga4.dateRange.endDate}`);
if (gsc) console.log(`GSC data: ${gsc.dateRange.startDate} → ${gsc.dateRange.endDate}`);
console.log(BAR);

// ─── GA4 Summary ─────────────────────────────────────────────────────────────
if (ga4) {
  const totalSessions = ga4.topPages.reduce((s, p) => s + parseInt(p.sessions || 0), 0);
  const totalConversions = ga4.conversions.reduce((s, r) => s + parseInt(r.eventCount || 0), 0);

  console.log('\nTRAFFIC (GA4)');
  console.log(`  Total sessions (top 25 pages): ${totalSessions.toLocaleString()}`);
  console.log(`  Total conversion events: ${totalConversions}`);

  if (ga4.conversions.length > 0) {
    console.log('\n  Conversions by type:');
    for (const c of ga4.conversions) {
      console.log(`    ${c.eventName.padEnd(25)} ${c.eventCount}`);
    }
  }

  console.log('\n  Top 10 pages by sessions:');
  for (const p of ga4.topPages.slice(0, 10)) {
    const eng = parseFloat(p.engagedSessions || 0);
    const ses = parseFloat(p.sessions || 0);
    const engRate = ses > 0 ? Math.round((eng / ses) * 100) + '%' : '-';
    console.log(`    ${p.pagePath.padEnd(50)} ${String(p.sessions).padStart(6)} sess  ${engRate} engaged`);
  }

  if (ga4.channels.length > 0) {
    console.log('\n  Traffic channels:');
    for (const c of ga4.channels) {
      console.log(`    ${c.sessionDefaultChannelGroup.padEnd(25)} ${String(c.sessions).padStart(6)} sessions  ${c.conversions} conv`);
    }
  }
}

// ─── GSC Summary ─────────────────────────────────────────────────────────────
if (gsc) {
  const totalClicks = gsc.topQueries.reduce((s, r) => s + parseInt(r.clicks || 0), 0);
  const totalImpressions = gsc.topQueries.reduce((s, r) => s + parseInt(r.impressions || 0), 0);

  console.log('\nSEARCH (GSC)');
  console.log(`  Total clicks (top 50 queries): ${totalClicks.toLocaleString()}`);
  console.log(`  Total impressions: ${totalImpressions.toLocaleString()}`);

  console.log('\n  Top 10 queries by clicks:');
  for (const q of gsc.topQueries.slice(0, 10)) {
    console.log(`    ${q.query.substring(0, 45).padEnd(46)} ${String(q.clicks).padStart(5)} clicks  pos ${q.position.padStart(5)}`);
  }

  if (gsc.opportunities.length > 0) {
    console.log(`\n  Top 10 ranking opportunities (pos 4–20, high impressions):`);
    for (const q of gsc.opportunities.slice(0, 10)) {
      console.log(`    ${q.query.substring(0, 45).padEnd(46)} pos ${q.position.padStart(5)}  ${String(q.impressions).padStart(6)} imp`);
    }
  }
}

// ─── Combined insights ────────────────────────────────────────────────────────
if (ga4 && gsc) {
  console.log('\nINSIGHTS');

  // Find pages with high traffic but low conversion events
  const topPagesSet = new Set(ga4.topPages.slice(0, 15).map(p => p.pagePath));
  console.log(`\n  High-traffic pages to review for CTA performance:`);
  for (const p of ga4.topPages.slice(0, 8)) {
    console.log(`    ${p.pagePath}`);
  }

  // Find queries ranking 4-10 that could rank #1-3 with optimization
  const page1Opportunities = gsc.opportunities.filter(q =>
    parseFloat(q.position) >= 4 && parseFloat(q.position) <= 10 && parseInt(q.impressions) >= 100
  );
  if (page1Opportunities.length > 0) {
    console.log(`\n  Page 1 optimization targets (pos 4–10, 100+ impressions):`);
    for (const q of page1Opportunities.slice(0, 5)) {
      console.log(`    "${q.query}" — pos ${q.position}, ${q.impressions} impressions`);
      console.log(`      → Optimize existing page, improve title tag, add FAQ targeting this exact query`);
    }
  }
}

console.log('\n' + BAR + '\n');
