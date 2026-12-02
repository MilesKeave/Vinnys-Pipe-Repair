#!/usr/bin/env node
/**
 * Thin Content & Programmatic SEO Audit
 * ─────────────────────────────────────────────
 * Detects thin content and pSEO pattern risks that can trigger Google's
 * scaled-content spam policy.
 *
 * Checks:
 *  1. Job story content depth (answerBox, problem, solution word counts)
 *  2. answerBox first-sentence quality (GEO/AI citation readiness)
 *  3. Near-duplicate solution text across job stories in same area
 *  4. Cross-area content reuse (exact duplicate detection)
 *  5. Service lede length (shared template text)
 *  6. Core areas with no job story coverage
 *
 * Usage:
 *   node scripts/pseo-audit.js              → audit + markdown report
 *   node scripts/pseo-audit.js --json       → also emit JSON
 *   node scripts/pseo-audit.js --ci         → exit 1 on CRITICAL issues
 *   node scripts/pseo-audit.js --quiet      → no console output
 *
 * Output: data/audit-reports/pseo-audit-YYYY-MM-DD.md
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT = join(__dirname, '..');
const REPORTS_DIR = join(ROOT, 'data', 'audit-reports');

const args = process.argv.slice(2);
const OPT_JSON  = args.includes('--json');
const OPT_CI    = args.includes('--ci');
const OPT_QUIET = args.includes('--quiet');

// ─────────────────────────────────────────────────────────────────────────────
// Load data
// ─────────────────────────────────────────────────────────────────────────────

const jobs     = JSON.parse(readFileSync(join(ROOT, 'src/data/jobs.json'), 'utf8'));
const areasRaw = JSON.parse(readFileSync(join(ROOT, 'src/data/areas.json'), 'utf8'));
const services = JSON.parse(readFileSync(join(ROOT, 'src/data/services.json'), 'utf8'));

const allJobs    = jobs.jobs ?? [];
const allAreas   = (areasRaw.groups ?? []).flatMap(g => g.areas ?? []);
const allServices = Array.isArray(services) ? services : Object.values(services);

// ONBOARDING: Set to the core service slugs that generate service×area pages
// These are your highest-priority services — typically 2–4 of them.
const CORE_SERVICES = allServices
  .filter(s => s.slug !== 'emergency-service')
  .map(s => s.slug)
  .slice(0, 4);

const publishedJobs   = allJobs.filter(j => j.published !== false);
const unpublishedJobs = allJobs.filter(j => j.published === false);

// ─────────────────────────────────────────────────────────────────────────────
// Utilities
// ─────────────────────────────────────────────────────────────────────────────

function wordCount(str) {
  if (!str) return 0;
  return str.trim().split(/\s+/).filter(Boolean).length;
}

function firstSentence(str) {
  if (!str) return '';
  const m = str.match(/^[^.!?]*[.!?]/);
  return m ? m[0].trim() : str.substring(0, 120);
}

function failsFirstSentenceTest(answerBox) {
  const first = firstSentence(answerBox);
  if (!first) return true;
  const contextFirst = [
    /^In [A-Z][a-z]+(?:'s)?/,
    /^[A-Z][a-z]+'s [a-z]+/,
    /^Original [a-z]+/i,
    /^A [a-z]+ in /i,
    /^Most [a-z]+ in /i,
    /^The buildings? in /i,
    /^Older /i,
  ];
  return contextFirst.some(p => p.test(first));
}

function similarity(a, b) {
  if (!a || !b) return 0;
  const wa = new Set(a.toLowerCase().split(/\W+/).filter(w => w.length > 4));
  const wb = new Set(b.toLowerCase().split(/\W+/).filter(w => w.length > 4));
  if (wa.size === 0 || wb.size === 0) return 0;
  let shared = 0;
  for (const w of wa) { if (wb.has(w)) shared++; }
  return shared / Math.max(wa.size, wb.size);
}

// ─────────────────────────────────────────────────────────────────────────────
// Issue collector
// ─────────────────────────────────────────────────────────────────────────────

const issues = [];

function flag(severity, page, check, detail, fix) {
  issues.push({ severity, page, check, detail, fix });
}

// ─── CHECK 1: Job story content depth ────────────────────────────────────────

for (const job of publishedJobs) {
  const url = `/service-areas/${job.areaSlug}/${job.jobSlug}/`;
  const abWords   = wordCount(job.answerBox);
  const probWords = wordCount(job.problem);
  const solWords  = wordCount(job.solution);

  if (abWords < 20) {
    flag('CRITICAL', url, 'answerbox-missing-or-empty',
      `answerBox is ${abWords} words — effectively missing`,
      'Write a 40–70 word answerBox. First sentence must directly answer the headline question.');
  } else if (abWords < 40) {
    flag('HIGH', url, 'answerbox-thin',
      `answerBox is ${abWords} words — below the 40-word minimum for AI citability`,
      'Expand to 40–70 words. The answerBox is the AI Overview / featured snippet target — it must be self-contained.');
  }

  if (abWords >= 20 && failsFirstSentenceTest(job.answerBox)) {
    flag('HIGH', url, 'answerbox-context-first',
      `answerBox opens with context, not the answer: "${firstSentence(job.answerBox ?? '').substring(0, 90)}"`,
      'Rewrite first sentence to directly answer the headline. Pattern: "You [do X] by [method]" or "The [thing] [happens] because [reason]". Context belongs in sentence 2+.');
  }

  if (probWords < 50) {
    flag('HIGH', url, 'problem-thin',
      `problem field is ${probWords} words — too thin to demonstrate real job evidence`,
      'Expand to 80–150 words. Include: building type, street or intersection, specific symptom, materials found.');
  }

  if (solWords < 60) {
    flag('HIGH', url, 'solution-thin',
      `solution field is ${solWords} words — too vague to demonstrate technical expertise`,
      'Expand to 80–150 words. Name: materials, methods, test results, scope, outcome.');
  }

  const totalWords = abWords + probWords + solWords;
  if (totalWords < 200) {
    flag('CRITICAL', url, 'job-story-overall-thin',
      `Combined answerBox + problem + solution is only ${totalWords} words — well below the 200-word minimum`,
      "A job story this thin reads as template padding. Expand all three fields before this page is indexed.");
  }
}

// ─── CHECK 2: Coverage map ────────────────────────────────────────────────────

const coverage = {};
for (const area of allAreas) {
  coverage[area.slug] = {};
  for (const svc of CORE_SERVICES) coverage[area.slug][svc] = [];
}

for (const job of publishedJobs) {
  for (const svc of (job.services ?? [])) {
    if (coverage[job.areaSlug] && CORE_SERVICES.includes(svc)) {
      coverage[job.areaSlug][svc].push(job);
    }
  }
}

const areaJobCount = {};
for (const area of allAreas) {
  areaJobCount[area.slug] = publishedJobs.filter(j => j.areaSlug === area.slug).length;
}

const coreAreaSlugs = new Set((areasRaw.groups[0]?.areas ?? []).map(a => a.slug));

const noJobSxaPages = [];
for (const area of allAreas) {
  for (const svc of CORE_SERVICES) {
    const jobsHere = coverage[area.slug]?.[svc]?.length ?? 0;
    if (jobsHere === 0) {
      noJobSxaPages.push({ area, svc, url: `/service-areas/${area.slug}/${svc}/` });
    }
  }
}

// Flag core areas with zero job coverage as content opportunity
for (const area of allAreas) {
  if (!coreAreaSlugs.has(area.slug)) continue;
  const emptySvcs = CORE_SERVICES.filter(s => (coverage[area.slug]?.[s]?.length ?? 0) === 0);
  if (emptySvcs.length >= 2) {
    flag('MEDIUM',
      `/service-areas/${area.slug}/`,
      'core-area-no-job-evidence',
      `Core area ${area.name} has no job stories for: ${emptySvcs.join(', ')}. Pages exist but lack real-work evidence.`,
      `Add job stories for ${emptySvcs.slice(0,2).join(', ')} in ${area.name}.`
    );
  }
}

// ─── CHECK 3: Near-duplicate solution text in same area ──────────────────────

const jobsByArea = {};
for (const job of publishedJobs) {
  if (!jobsByArea[job.areaSlug]) jobsByArea[job.areaSlug] = [];
  jobsByArea[job.areaSlug].push(job);
}

for (const [areaSlug, areaJobs] of Object.entries(jobsByArea)) {
  for (let i = 0; i < areaJobs.length; i++) {
    for (let j = i + 1; j < areaJobs.length; j++) {
      const simSolution = similarity(areaJobs[i].solution, areaJobs[j].solution);
      const simProblem  = similarity(areaJobs[i].problem,  areaJobs[j].problem);
      const avgSim      = (simSolution + simProblem) / 2;

      if (avgSim > 0.65) {
        flag('CRITICAL', `/service-areas/${areaSlug}/`, 'near-duplicate-job-content',
          `"${areaJobs[i].jobSlug}" and "${areaJobs[j].jobSlug}" are ${Math.round(avgSim * 100)}% similar`,
          'Both stories must describe genuinely different jobs. Rewrite to surface what was actually distinct.');
      } else if (avgSim > 0.50) {
        flag('HIGH', `/service-areas/${areaSlug}/`, 'similar-job-content',
          `"${areaJobs[i].jobSlug}" and "${areaJobs[j].jobSlug}" have ${Math.round(avgSim * 100)}% content similarity`,
          'Differentiate narratives with technically specific language unique to each job.');
      }
    }
  }
}

// ─── CHECK 4: Cross-area duplicate detection ─────────────────────────────────

const solutionPrints = new Map();
for (const job of publishedJobs) {
  if (!job.solution || job.solution.length < 80) continue;
  const fp = job.solution.toLowerCase().replace(/\s+/g, ' ').trim().substring(0, 180);
  if (solutionPrints.has(fp)) {
    flag('CRITICAL', `/service-areas/${job.areaSlug}/${job.jobSlug}/`, 'cross-area-duplicate-content',
      `Solution text nearly identical to ${solutionPrints.get(fp)} — exact content reused across areas`,
      'Each job story must document a unique real job. Identical solution text is a textbook pSEO pattern.');
  } else {
    solutionPrints.set(fp, `${job.areaSlug}/${job.jobSlug}`);
  }
}

// ─── CHECK 5: Service lede length ────────────────────────────────────────────

for (const svc of allServices) {
  if (!CORE_SERVICES.includes(svc.slug)) continue;
  const ledeWords = wordCount(svc.lede);
  if (ledeWords < 25) {
    flag('MEDIUM', `/services/${svc.slug}/`, 'service-lede-too-short',
      `service.lede for "${svc.name}" is only ${ledeWords} words — shared across all area pages`,
      'Expand lede to 50+ words. More substantive shared text improves every area page it renders on.');
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Score and report
// ─────────────────────────────────────────────────────────────────────────────

const dateStr = new Date().toISOString().split('T')[0];
const business = JSON.parse(readFileSync(join(ROOT, 'src/data/business.json'), 'utf8'));

const bySev = { CRITICAL: [], HIGH: [], MEDIUM: [], LOW: [], INFO: [] };
for (const issue of issues) {
  (bySev[issue.severity] ?? bySev['INFO']).push(issue);
}

const criticalCount = bySev.CRITICAL.length;
const highCount     = bySev.HIGH.length;
const mediumCount   = bySev.MEDIUM.length;
const totalIssues   = issues.length;

let pseoRisk, pseoReason;
if (criticalCount > 3) {
  pseoRisk   = 'HIGH';
  pseoReason = `${criticalCount} critical content issues found in published job stories. Fix before next publish.`;
} else if (criticalCount > 0 || highCount > 10) {
  pseoRisk   = 'MEDIUM';
  pseoReason = `${criticalCount} critical and ${highCount} high issues. Address answerBox quality first.`;
} else if (highCount > 0) {
  pseoRisk   = 'LOW';
  pseoReason = `No critical issues. ${highCount} high-priority improvements identified.`;
} else {
  pseoRisk   = 'CLEAN';
  pseoReason = `No critical or high content issues. Job stories pass depth and quality checks.`;
}

const rawPenalty = criticalCount * 20 + highCount * 6 + mediumCount * 2;
const seoScore = Math.max(0, Math.min(100, 100 - rawPenalty));
const totalSxaPages = CORE_SERVICES.length * allAreas.length;

// ─── Build markdown ───────────────────────────────────────────────────────────

let md = '';
md += `# ${business.name} Thin Content & pSEO Audit — ${dateStr}\n\n`;
md += `> **Purpose:** Detect thin content and programmatic SEO patterns that risk Google's scaled-content penalty.\n\n`;
md += `---\n\n## Summary\n\n`;
md += `| Metric | Value |\n| --- | --- |\n`;
md += `| Content health score | **${seoScore}/100** |\n`;
md += `| pSEO risk level | **${pseoRisk}** |\n`;
md += `| 🔴 Critical | ${criticalCount} |\n`;
md += `| 🟠 High | ${highCount} |\n`;
md += `| 🟡 Medium | ${mediumCount} |\n`;
md += `| Total issues | ${totalIssues} |\n`;
md += `| Published job stories | ${publishedJobs.length} |\n`;
md += `| Unpublished (queue) | ${unpublishedJobs.length} |\n\n`;
md += `### pSEO Risk: ${pseoRisk}\n\n${pseoReason}\n\n`;

if (criticalCount > 0) {
  md += `---\n\n## 🔴 Critical Issues (${criticalCount})\n\n`;
  for (const issue of bySev.CRITICAL) {
    md += `### \`${issue.page}\` · ${issue.check}\n\n`;
    md += `**Problem:** ${issue.detail}\n\n**Fix:** ${issue.fix}\n\n`;
  }
}

if (highCount > 0) {
  md += `---\n\n## 🟠 High Issues (${highCount})\n\n`;
  for (const issue of bySev.HIGH) {
    md += `### \`${issue.page}\` · ${issue.check}\n\n`;
    md += `**Problem:** ${issue.detail}\n\n**Fix:** ${issue.fix}\n\n`;
  }
}

if (mediumCount > 0) {
  md += `---\n\n## 🟡 Medium Issues (${mediumCount})\n\n`;
  for (const issue of bySev.MEDIUM) {
    md += `- **\`${issue.page}\`** · ${issue.check}: ${issue.detail}\n`;
  }
  md += `\n`;
}

md += `---\n\n## Coverage Map\n\n`;
md += `| Area | Borough | ${CORE_SERVICES.join(' | ')} | Total jobs |\n`;
md += `| --- | --- | ${CORE_SERVICES.map(() => '---').join(' | ')} | --- |\n`;
for (const area of allAreas) {
  const cells = [area.name, area.borough ?? ''];
  for (const svc of CORE_SERVICES) {
    const n = coverage[area.slug]?.[svc]?.length ?? 0;
    cells.push(n > 0 ? `✅ ${n}` : '⚠️');
  }
  cells.push(String(areaJobCount[area.slug] ?? 0));
  md += `| ${cells.join(' | ')} |\n`;
}

md += `\n---\n*Generated: ${new Date().toISOString()} · Run \`node scripts/pseo-audit.js\` to refresh*\n`;

// Write report
mkdirSync(REPORTS_DIR, { recursive: true });
const mdPath = join(REPORTS_DIR, `pseo-audit-${dateStr}.md`);
writeFileSync(mdPath, md, 'utf8');

if (OPT_JSON) {
  const jsonPath = join(REPORTS_DIR, `pseo-audit-${dateStr}.json`);
  writeFileSync(jsonPath, JSON.stringify({ date: dateStr, seoScore, pseoRisk, issues }, null, 2), 'utf8');
}

if (!OPT_QUIET) {
  console.log(`\npSEO Audit — ${business.name} · ${dateStr}`);
  console.log(`  Score: ${seoScore}/100  |  Risk: ${pseoRisk}`);
  console.log(`  🔴 Critical: ${criticalCount}  🟠 High: ${highCount}  🟡 Medium: ${mediumCount}`);
  console.log(`  Published jobs: ${publishedJobs.length}  |  Queue: ${unpublishedJobs.length}`);
  console.log(`  Report → ${mdPath}\n`);
}

if (OPT_CI && criticalCount > 0) process.exit(1);
