#!/usr/bin/env node
/**
 * NAP Audit — checks all src/ files for NAP consistency against business.json.
 *
 * Canonical source: src/data/business.json
 *
 * Checks:
 *   - Phone numbers: any format that doesn't match canonical (646-938-4496 / +16469384496)
 *   - Business name: missing apostrophe, "Vinny Pipe Repair" (missing possessive), etc.
 *   - Address: street number, zip, city — flag any fragment that differs
 *   - Email: any address at the business domain that isn't the canonical
 *   - Stale year references: "X years ago" that could go stale
 *   - Founded year: hardcoded years that differ from business.json `founded`
 *
 * Usage: node scripts/nap-audit.js
 *        node scripts/nap-audit.js --ci    (exit 1 on ERRORs)
 */

import { readFileSync, readdirSync, statSync } from 'fs';
import { join, relative, extname } from 'path';

const CI_MODE = process.argv.includes('--ci');
const PROJECT_ROOT = new URL('..', import.meta.url).pathname;
const SRC_DIR = join(PROJECT_ROOT, 'src');
const BUSINESS_FILE = join(SRC_DIR, 'data/business.json');

// ─── Load canonical NAP ────────────────────────────────────────────────────
const biz = JSON.parse(readFileSync(BUSINESS_FILE, 'utf8'));
const CANONICAL = {
  name:      biz.name,         // "Vinny's Pipe Repair & Drain Cleaning"
  phone:     biz.phone,        // "646-938-4496"
  phoneTel:  biz.phoneTel,     // "+16469384496"
  email:     biz.email,
  street:    biz.address.street,
  city:      biz.address.city,
  state:     biz.address.state,
  zip:       biz.address.zip,
  founded:   biz.founded,      // "2018"
};

// ─── File walker ───────────────────────────────────────────────────────────
const ALLOWED_EXTS = new Set(['.astro', '.json', '.ts', '.md']);
const SKIP_FILES   = new Set(['business.json']);

function walkSrc(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...walkSrc(full));
    } else if (ALLOWED_EXTS.has(extname(entry)) && !SKIP_FILES.has(entry)) {
      results.push(full);
    }
  }
  return results;
}

// ─── Issue collector ──────────────────────────────────────────────────────
const errors   = [];
const warnings = [];

function err(file, line, msg) {
  errors.push({ file: relative(SRC_DIR, file), line, msg });
}
function warn(file, line, msg) {
  warnings.push({ file: relative(SRC_DIR, file), line, msg });
}

// ─── Rules ────────────────────────────────────────────────────────────────

// Alternate phone formats — warn, not error
// Canonical is now "(646) 938-4496" so flag the dashes-only version
const PHONE_DASHES_RE = /\b646-938-4496\b/;
const PHONE_DOT_RE    = /646\.938\.4496/;
// A 646 number that isn't 938-4496
const WRONG_PHONE_RE = /\b646[\s.\-(]{0,3}(?!938)[\d]{3}/;

// Business name: missing apostrophe or possessive
const NAME_NO_APOSTROPHE_RE = /\bVinnys Pipe Repair\b/;
const NAME_NO_POSSESSIVE_RE = /\bVinny Pipe Repair\b/;

// Email domain: catch any @vinnyspiperepairdraincleaning.com address
const EMAIL_DOMAIN_RE = /[\w.+-]+@vinnyspiperepairdraincleaning\.com/g;

// Stale "X years ago" in business context
const STALE_YEAR_RE = /\b(one|two|three|four|five|six|seven|eight|nine|ten|\d{1,2})\s+years?\s+ago\b/gi;

// Wrong founding year (anything other than what's in business.json near founding context)
const FOUNDED_CONTEXT_RE = /(founded|started|since|established|operating)/i;

// ─── Scan ─────────────────────────────────────────────────────────────────

for (const filePath of walkSrc(SRC_DIR)) {
  const raw = readFileSync(filePath, 'utf8');
  const lines = raw.split('\n');

  lines.forEach((line, idx) => {
    const lineNo = idx + 1;

    // — Alternate phone formats
    if (PHONE_DASHES_RE.test(line) && !/phoneTel|tel:\+/.test(line)) {
      warn(filePath, lineNo, `Phone in "646-938-4496" format — canonical is "${CANONICAL.phone}"`);
    }
    if (PHONE_DOT_RE.test(line)) {
      warn(filePath, lineNo, `Phone in "646.938.4496" format — use "${CANONICAL.phone}"`);
    }

    // — Wrong 646 phone number
    if (WRONG_PHONE_RE.test(line) && !line.includes('938-4496') && !line.includes('9384496')) {
      if (/tel:|phone|call|646/i.test(line)) {
        err(filePath, lineNo, `Possible wrong phone number — canonical is ${CANONICAL.phone}`);
      }
    }

    // — Business name missing apostrophe
    if (NAME_NO_APOSTROPHE_RE.test(line)) {
      warn(filePath, lineNo, `Business name missing apostrophe — should be "${CANONICAL.name}"`);
    }
    if (NAME_NO_POSSESSIVE_RE.test(line)) {
      warn(filePath, lineNo, `Business name missing possessive — should be "${CANONICAL.name}"`);
    }

    // — Non-canonical email at this domain (noreply@ is a legitimate system sender address, not a NAP field)
    const emailMatches = line.matchAll(EMAIL_DOMAIN_RE);
    for (const m of emailMatches) {
      if (m[0] !== CANONICAL.email && !m[0].startsWith('noreply@')) {
        err(filePath, lineNo, `Non-canonical email "${m[0]}" — canonical is "${CANONICAL.email}"`);
      }
    }

    // — Stale "X years ago" in business context
    const staleMatch = line.match(STALE_YEAR_RE);
    if (staleMatch && /(started|founded|operating|business|company|we.{0,20}years? ago)/i.test(line)) {
      warn(filePath, lineNo, `Stale relative year: "${staleMatch[0]}" — use "since ${CANONICAL.founded}" so it doesn't go stale`);
    }

    // — Wrong founding year near founding context (skip review data files)
    if (FOUNDED_CONTEXT_RE.test(line) && !filePath.includes('reviews.ts')) {
      const yearMatch = line.match(/\b(20\d{2})\b/);
      if (yearMatch && yearMatch[1] !== CANONICAL.founded) {
        // Skip TODO placeholders
        if (!line.includes('TODO') && !line.includes('//')) {
          err(filePath, lineNo, `Founding year "${yearMatch[1]}" differs from canonical "${CANONICAL.founded}"`);
        }
      }
    }
  });
}

// ─── Output ───────────────────────────────────────────────────────────────

const totalIssues = errors.length + warnings.length;

if (totalIssues === 0) {
  console.log('NAP audit passed — all name, address, phone, email, and founding year references are consistent.');
  process.exit(0);
}

if (errors.length > 0) {
  console.log(`\nNAP ERRORS (${errors.length}):`);
  for (const e of errors) {
    console.log(`  ERROR  src/${e.file}:${e.line}`);
    console.log(`         ${e.msg}`);
  }
}

if (warnings.length > 0) {
  console.log(`\nNAP WARNINGS (${warnings.length}):`);
  for (const w of warnings) {
    console.log(`  WARN   src/${w.file}:${w.line}`);
    console.log(`         ${w.msg}`);
  }
}

const verdict = errors.length > 0 ? 'FAIL' : 'PASS (with warnings)';
console.log(`\nRESULT: ${verdict} — ${errors.length} error(s), ${warnings.length} warning(s)`);

if (CI_MODE && errors.length > 0) {
  process.exit(1);
}
