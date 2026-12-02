#!/usr/bin/env node
/**
 * SEO Opportunities
 * ─────────────────────────────
 * Analyzes the site's data to find content and SEO opportunities.
 * Does not require a build — reads from src/data/ directly.
 *
 * Reports:
 *  1. Areas with no published job stories (most likely to rank once populated)
 *  2. Services with no job stories in any area
 *  3. Areas with nearby areas listed but no cross-links in jobs
 *  4. blog-queue entries ready to publish
 *  5. GBP posts queue summary
 *  6. Service × area coverage gaps (core areas first)
 *
 * Usage:
 *   node scripts/seo-opportunities.js
 *   node scripts/seo-opportunities.js --json
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT = join(__dirname, '..');
const JSON_MODE = process.argv.includes('--json');

const business = JSON.parse(readFileSync(join(ROOT, 'src/data/business.json'), 'utf8'));
const jobsRaw  = JSON.parse(readFileSync(join(ROOT, 'src/data/jobs.json'), 'utf8'));
const areasRaw = JSON.parse(readFileSync(join(ROOT, 'src/data/areas.json'), 'utf8'));
const services = JSON.parse(readFileSync(join(ROOT, 'src/data/services.json'), 'utf8'));

const allJobs    = (jobsRaw.jobs || []);
const allAreas   = (areasRaw.groups ?? []).flatMap(g => g.areas ?? []);
const allServices = Array.isArray(services) ? services : [];

const publishedJobs = allJobs.filter(j => j.published !== false);
const queuedJobs    = allJobs.filter(j => j.published === false);

const BAR = '─'.repeat(72);

// ─── 1. Areas with no published jobs ─────────────────────────────────────────
const jobsByArea = {};
for (const job of publishedJobs) {
  if (!jobsByArea[job.areaSlug]) jobsByArea[job.areaSlug] = [];
  jobsByArea[job.areaSlug].push(job);
}

const coreAreas = areasRaw.groups?.[0]?.areas ?? [];
const areasNoJobs = allAreas.filter(a => !jobsByArea[a.slug]);
const coreAreasNoJobs = areasNoJobs.filter(a => coreAreas.some(c => c.slug === a.slug));
const otherAreasNoJobs = areasNoJobs.filter(a => !coreAreas.some(c => c.slug === a.slug));

// ─── 2. Services with no job coverage ────────────────────────────────────────
const jobsByService = {};
for (const job of publishedJobs) {
  for (const svc of (job.services || [])) {
    if (!jobsByService[svc]) jobsByService[svc] = [];
    jobsByService[svc].push(job);
  }
}
const servicesNoJobs = allServices.filter(s => !jobsByService[s.slug] && s.slug !== 'emergency-service');

// ─── 3. Blog queue ────────────────────────────────────────────────────────────
let blogQueue = [];
const blogQueuePath = join(ROOT, 'src/data/blog-queue.json');
if (existsSync(blogQueuePath)) {
  const bq = JSON.parse(readFileSync(blogQueuePath, 'utf8'));
  blogQueue = (bq.queue ?? bq ?? []).filter(e => e.status === 'ready' || e.status === 'in-progress');
}

// ─── 4. GBP posts queue ────────────────────────────────────────────────────────
let gbpPostsReady = 0;
const gbpPath = join(ROOT, 'src/data/gbp-posts.json');
if (existsSync(gbpPath)) {
  const gbp = JSON.parse(readFileSync(gbpPath, 'utf8'));
  const posts = gbp.posts ?? gbp ?? [];
  gbpPostsReady = posts.filter(p => p.status === 'ready').length;
}

// ─── 5. Service × area coverage ──────────────────────────────────────────────
const coreServiceSlugs = allServices
  .filter(s => s.slug !== 'emergency-service')
  .map(s => s.slug)
  .slice(0, 4);

const gaps = [];
for (const area of coreAreas) {
  for (const svc of coreServiceSlugs) {
    const hasJobs = publishedJobs.some(j => j.areaSlug === area.slug && (j.services || []).includes(svc));
    if (!hasJobs) {
      gaps.push({ area: area.name, areaSlug: area.slug, service: svc, url: `/service-areas/${area.slug}/${svc}/` });
    }
  }
}

// ─── Output ───────────────────────────────────────────────────────────────────

console.log(`\nSEO Opportunities — ${business.name}`);
console.log(BAR);

console.log(`\nPublished job stories: ${publishedJobs.length}`);
console.log(`Queued (unpublished): ${queuedJobs.length}`);
console.log(`Total areas: ${allAreas.length}  |  Areas with jobs: ${Object.keys(jobsByArea).length}  |  Areas without: ${areasNoJobs.length}`);

if (coreAreasNoJobs.length > 0) {
  console.log(`\n🎯 PRIORITY: Core areas with no job stories (highest impact to fill):`);
  for (const a of coreAreasNoJobs) {
    console.log(`  - ${a.name} → /service-areas/${a.slug}/`);
  }
}

if (servicesNoJobs.length > 0) {
  console.log(`\n📋 Services with no job stories yet:`);
  for (const s of servicesNoJobs) {
    console.log(`  - ${s.name} → /services/${s.slug}/`);
  }
}

if (queuedJobs.length > 0) {
  console.log(`\n📝 Queued job stories ready to publish:`);
  for (const j of queuedJobs) {
    console.log(`  - ${j.title} (${j.areaSlug}) → set published: true when ready`);
  }
}

if (blogQueue.length > 0) {
  console.log(`\n✍️  Blog posts in queue (status: ready/in-progress):`);
  for (const p of blogQueue.slice(0, 5)) {
    console.log(`  - ${p.title ?? p.slug}`);
  }
}

if (gbpPostsReady > 0) {
  console.log(`\n📍 GBP posts ready to publish: ${gbpPostsReady}`);
}

if (gaps.length > 0) {
  console.log(`\n⚠️  Coverage gaps (core areas × core services without job stories): ${gaps.length}`);
  for (const g of gaps.slice(0, 10)) {
    console.log(`  - ${g.area} × ${g.service}`);
  }
  if (gaps.length > 10) console.log(`  ... and ${gaps.length - 10} more`);
}

console.log('');

if (JSON_MODE) {
  mkdirSync(join(ROOT, 'data'), { recursive: true });
  const dateStr = new Date().toISOString().split('T')[0];
  const outPath = join(ROOT, `data/seo-opportunities-${dateStr}.json`);
  writeFileSync(outPath, JSON.stringify({
    generatedAt: new Date().toISOString(),
    publishedJobs: publishedJobs.length,
    queuedJobs: queuedJobs.length,
    areasNoJobs,
    servicesNoJobs,
    blogQueue,
    gbpPostsReady,
    coverageGaps: gaps,
  }, null, 2));
  console.log(`JSON → ${outPath}\n`);
}
