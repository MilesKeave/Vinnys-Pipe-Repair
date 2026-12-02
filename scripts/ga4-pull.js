#!/usr/bin/env node
/**
 * GA4 Weekly Data Pull
 *
 * Pulls top pages, conversion events, and traffic sources from GA4.
 * Uses Google service account auth via JWT (no extra packages).
 *
 * SETUP:
 *  1. Create a Google Cloud project
 *  2. Enable the Google Analytics Data API
 *  3. Create a service account, download the JSON key
 *  4. Add the service account email as a Viewer in GA4 property settings
 *  5. Set env vars (locally in .env, in production via Vercel):
 *       GOOGLE_CLIENT_EMAIL   — service account email
 *       GOOGLE_PRIVATE_KEY    — service account private key (with \n escaped as \\n)
 *       GA4_PROPERTY_ID       — numeric GA4 property ID (find in GA4 → Admin → Property Settings)
 *
 * Usage:
 *   node scripts/ga4-pull.js
 *
 * Output: data/ga4-weekly-YYYY-MM-DD.json
 */

import { createSign } from 'node:crypto';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
const privateKey  = (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n');
const propertyId  = process.env.GA4_PROPERTY_ID;

if (!clientEmail || !privateKey) {
  console.error('\nMissing env vars: GOOGLE_CLIENT_EMAIL and GOOGLE_PRIVATE_KEY are required.\n');
  console.error('See setup instructions at top of this file.\n');
  process.exit(1);
}

if (!propertyId) {
  console.error('\nMissing env var: GA4_PROPERTY_ID\n');
  process.exit(1);
}

function b64url(buf) {
  return Buffer.from(buf).toString('base64')
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function makeJWT(scope) {
  const now = Math.floor(Date.now() / 1000);
  const header  = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const payload = b64url(JSON.stringify({
    iss: clientEmail,
    scope,
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now,
  }));
  const signing = `${header}.${payload}`;
  const sign = createSign('RSA-SHA256');
  sign.update(signing);
  return `${signing}.${b64url(sign.sign(privateKey))}`;
}

async function getToken() {
  const jwt = makeJWT('https://www.googleapis.com/auth/analytics.readonly');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Auth failed: ${text}`);
  }
  const data = await res.json();
  return data.access_token;
}

async function runReport(token, body) {
  const res = await fetch(
    `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }
  );
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Report failed: ${text}`);
  }
  return res.json();
}

function parseRows(report) {
  if (!report.rows) return [];
  const dimHeaders = report.dimensionHeaders?.map(h => h.name) ?? [];
  const metHeaders = report.metricHeaders?.map(h => h.name) ?? [];
  return report.rows.map(row => {
    const obj = {};
    dimHeaders.forEach((k, i) => obj[k] = row.dimensionValues?.[i]?.value ?? '');
    metHeaders.forEach((k, i) => obj[k] = row.metricValues?.[i]?.value ?? '0');
    return obj;
  });
}

const dateRange = { startDate: '7daysAgo', endDate: 'today' };

try {
  const token = await getToken();
  console.log('GA4 auth OK');

  const [topPages, conversions, channels] = await Promise.all([
    runReport(token, {
      dateRanges: [dateRange],
      dimensions: [{ name: 'pagePath' }],
      metrics: [{ name: 'sessions' }, { name: 'engagedSessions' }, { name: 'bounceRate' }],
      orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
      limit: 25,
    }),
    runReport(token, {
      dateRanges: [dateRange],
      dimensions: [{ name: 'eventName' }],
      metrics: [{ name: 'eventCount' }],
      dimensionFilter: {
        filter: {
          fieldName: 'eventName',
          inListFilter: { values: ['lead', 'call_click', 'email_click', 'text_click', 'form_submission', 'emergency_call'] }
        }
      },
    }),
    runReport(token, {
      dateRanges: [dateRange],
      dimensions: [{ name: 'sessionDefaultChannelGroup' }],
      metrics: [{ name: 'sessions' }, { name: 'conversions' }],
      orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
    }),
  ]);

  const output = {
    generatedAt: new Date().toISOString(),
    dateRange,
    topPages:    parseRows(topPages),
    conversions: parseRows(conversions),
    channels:    parseRows(channels),
  };

  mkdirSync(join(ROOT, 'data'), { recursive: true });
  const dateStr = new Date().toISOString().split('T')[0];
  const outPath = join(ROOT, `data/ga4-weekly-${dateStr}.json`);
  writeFileSync(outPath, JSON.stringify(output, null, 2));
  console.log(`\nGA4 pull complete → ${outPath}`);
  console.log(`Top page: ${output.topPages[0]?.pagePath ?? 'n/a'} (${output.topPages[0]?.sessions ?? 0} sessions)`);
  console.log(`Total conversions: ${output.conversions.reduce((s, r) => s + parseInt(r.eventCount || 0), 0)}\n`);

} catch (err) {
  console.error(`\nGA4 pull failed: ${err.message}\n`);
  process.exit(1);
}
