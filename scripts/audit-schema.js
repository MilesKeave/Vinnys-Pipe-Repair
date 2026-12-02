#!/usr/bin/env node
/**
 * Post-build schema audit
 * Run: node scripts/audit-schema.js
 * Or via: npm run audit (after build)
 *
 * Reads every .html file in dist/, extracts JSON-LD blocks, and validates
 * required fields per schema @type. Exits 1 on any ERROR, 0 if clean (warnings ok).
 *
 * ONBOARDING: Set PROD_ORIGIN below to match business.json `url` field.
 * Also add any additional schema @types to RULES as needed for this client.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const DIST = join(__dirname, '../dist');

// ONBOARDING: Read from business.json
const business = JSON.parse(readFileSync(join(__dirname, '../src/data/business.json'), 'utf8'));
const PROD_ORIGIN = business.url.replace(/\/$/, '');

// ---------------------------------------------------------------------------
// Rules: required and recommended fields per @type
// ERROR = build fails. WARN = flagged but does not fail.
// ---------------------------------------------------------------------------
const RULES = {
  LocalBusiness: {
    required: ['name', 'address', 'telephone', 'url'],
    recommended: ['openingHours', 'areaServed', 'sameAs'],
  },
  Electrician: {
    required: ['name', 'address', 'telephone', 'url'],
    recommended: ['openingHours', 'areaServed', 'sameAs'],
  },
  Plumber: {
    required: ['name', 'address', 'telephone', 'url'],
    recommended: ['openingHours', 'areaServed', 'sameAs'],
  },
  HVACBusiness: {
    required: ['name', 'address', 'telephone', 'url'],
    recommended: ['openingHours', 'areaServed'],
  },
  GlassAndWindowContractor: {
    required: ['name', 'address', 'telephone', 'url'],
    recommended: ['openingHours', 'areaServed'],
  },
  RoofingContractor: {
    required: ['name', 'address', 'telephone', 'url'],
    recommended: ['openingHours', 'areaServed'],
  },
  GeneralContractor: {
    required: ['name', 'address', 'telephone', 'url'],
    recommended: ['openingHours', 'areaServed'],
  },
  Service: {
    required: ['name', 'provider'],
    recommended: ['areaServed', 'offers', 'description'],
  },
  Article: {
    required: ['headline', 'author', 'publisher', 'datePublished'],
    recommended: ['dateModified', 'image', 'abstract'],
  },
  BlogPosting: {
    required: ['headline', 'author', 'publisher', 'datePublished'],
    recommended: ['dateModified', 'image', 'description'],
  },
  BreadcrumbList: {
    required: ['itemListElement'],
    recommended: [],
  },
  FAQPage: {
    required: ['mainEntity'],
    recommended: [],
  },
  Person: {
    required: ['name'],
    recommended: ['jobTitle', 'worksFor'],
  },
  WebSite: {
    required: ['name', 'url'],
    recommended: ['potentialAction'],
  },
};

// Types where `url` field should match the page canonical exactly
const URL_MUST_MATCH_CANONICAL = new Set(['BlogPosting', 'Article']);

// Address sub-object required fields
// streetAddress and postalCode are omitted — this is a service-area business with no physical storefront
const ADDRESS_REQUIRED = ['addressLocality', 'addressRegion'];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function walkHtml(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) results.push(...walkHtml(full));
    else if (entry.endsWith('.html')) results.push(full);
  }
  return results;
}

function extractCanonical(html) {
  const m = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)
    || html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
  return m ? m[1] : null;
}

function checkUrlField(block, canonical, filePath) {
  const issues = [];
  const type = block['@type'];
  const url = block.url;
  if (!url || typeof url !== 'string') return issues;

  const path = `${filePath} [@type=${type}]`;

  if (url.startsWith('http://')) {
    issues.push({ level: 'ERROR', msg: `${path} — url uses http:// instead of https://: "${url}"` });
    return issues;
  }

  if (!url.startsWith(PROD_ORIGIN)) {
    issues.push({ level: 'ERROR', msg: `${path} — url uses wrong domain (expected ${PROD_ORIGIN}): "${url}"` });
    return issues;
  }

  if (URL_MUST_MATCH_CANONICAL.has(type) && canonical) {
    if (url !== canonical) {
      issues.push({
        level: 'ERROR',
        msg: `${path} — url "${url}" does not match page canonical "${canonical}"`,
      });
    }
  }

  return issues;
}

function extractJsonLd(html) {
  const blocks = [];
  const re = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = re.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(match[1]);
      if (Array.isArray(parsed)) blocks.push(...parsed);
      else if (parsed['@graph']) blocks.push(...parsed['@graph']);
      else blocks.push(parsed);
    } catch {
      blocks.push({ __parseError: match[1].slice(0, 80) });
    }
  }
  return blocks;
}

function checkAddress(addr, path) {
  const issues = [];
  if (!addr || typeof addr !== 'object') {
    issues.push({ level: 'ERROR', msg: `${path} — address exists but is not an object` });
    return issues;
  }
  for (const field of ADDRESS_REQUIRED) {
    if (!addr[field]) {
      issues.push({ level: 'ERROR', msg: `${path} — address missing required field: ${field}` });
    }
  }
  return issues;
}

function checkDateFormat(value, fieldName, path) {
  if (!/^\d{4}-\d{2}-\d{2}/.test(value)) {
    return { level: 'ERROR', msg: `${path} — ${fieldName} is not ISO 8601 format: "${value}"` };
  }
  return null;
}

function auditBlock(block, filePath) {
  const issues = [];
  const type = block['@type'];
  const path = `${filePath} [@type=${type}]`;

  if (block.__parseError) {
    issues.push({ level: 'ERROR', msg: `${filePath} — JSON-LD parse error: ${block.__parseError}` });
    return issues;
  }

  if (!type) return issues;

  const rule = RULES[type];
  if (!rule) return issues;

  for (const field of rule.required) {
    if (block[field] === undefined || block[field] === null || block[field] === '') {
      issues.push({ level: 'ERROR', msg: `${path} — missing required field: "${field}"` });
    }
  }

  for (const field of rule.recommended) {
    if (block[field] === undefined || block[field] === null || block[field] === '') {
      issues.push({ level: 'WARN', msg: `${path} — missing recommended field: "${field}"` });
    }
  }

  if (block.address !== undefined) {
    issues.push(...checkAddress(block.address, path));
  }

  // Deep-check nested provider address (Service schema)
  if (type === 'Service' && block.provider) {
    const providerType = block.provider['@type'];
    const isLocalBiz = providerType && [
      'Plumber','HVACBusiness','LocalBusiness','Organization','Electrician',
      'GlassAndWindowContractor','RoofingContractor','GeneralContractor'
    ].includes(providerType);
    if (isLocalBiz) {
      if (!block.provider.address) {
        issues.push({ level: 'ERROR', msg: `${path} > provider — LocalBusiness provider missing required "address"` });
      } else {
        issues.push(...checkAddress(block.provider.address, `${path} > provider`));
      }
    }
  }

  if (block.datePublished) {
    const err = checkDateFormat(block.datePublished, 'datePublished', path);
    if (err) issues.push(err);
  }
  if (block.dateModified) {
    const err = checkDateFormat(block.dateModified, 'dateModified', path);
    if (err) issues.push(err);
  }

  if (type === 'BreadcrumbList' && Array.isArray(block.itemListElement)) {
    block.itemListElement.forEach((item, i) => {
      if (!item.name) issues.push({ level: 'ERROR', msg: `${path} — itemListElement[${i}] missing "name"` });
      if (!item.item) issues.push({ level: 'WARN', msg: `${path} — itemListElement[${i}] missing "item" URL` });
    });
  }

  if (type === 'Service' && block.provider) {
    if (!block.provider.name) {
      issues.push({ level: 'ERROR', msg: `${path} — provider missing "name"` });
    }
  }

  return issues;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
let htmlFiles;
try {
  htmlFiles = walkHtml(DIST);
} catch {
  console.error(`ERROR: dist/ folder not found. Run "astro build" first.`);
  process.exit(1);
}

let totalErrors = 0;
let totalWarnings = 0;
let totalPages = 0;
let pagesWithSchema = 0;
const allIssues = [];

for (const file of htmlFiles) {
  totalPages++;
  const html = readFileSync(file, 'utf8');
  const blocks = extractJsonLd(html);
  if (blocks.length === 0) continue;
  pagesWithSchema++;

  const relPath = relative(DIST, file);
  const canonical = extractCanonical(html);

  for (const block of blocks) {
    const issues = [
      ...auditBlock(block, relPath),
      ...checkUrlField(block, canonical, relPath),
    ];
    for (const issue of issues) {
      allIssues.push(issue);
      if (issue.level === 'ERROR') totalErrors++;
      else totalWarnings++;
    }
  }
}

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------
console.log(`\n📋 Schema Audit — ${business.name}`);
console.log(`   Pages scanned: ${totalPages}`);
console.log(`   Pages with JSON-LD: ${pagesWithSchema}`);
console.log(`   Errors: ${totalErrors}`);
console.log(`   Warnings: ${totalWarnings}\n`);

if (allIssues.length === 0) {
  console.log('✅  All schema checks passed.\n');
  process.exit(0);
}

const errors = allIssues.filter(i => i.level === 'ERROR');
const warnings = allIssues.filter(i => i.level === 'WARN');

if (errors.length > 0) {
  console.log('❌  ERRORS (must fix before shipping):');
  for (const e of errors) console.log(`   ${e.msg}`);
  console.log('');
}

if (warnings.length > 0) {
  console.log('⚠️   WARNINGS (recommended fixes):');
  for (const w of warnings) console.log(`   ${w.msg}`);
  console.log('');
}

if (totalErrors > 0) {
  console.log(`Schema audit FAILED — ${totalErrors} error(s) must be resolved.\n`);
  process.exit(1);
} else {
  console.log(`Schema audit passed with ${totalWarnings} warning(s).\n`);
  process.exit(0);
}
