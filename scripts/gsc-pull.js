#!/usr/bin/env node
/**
 * Google Search Console Weekly Data Pull
 *
 * Pulls top queries, top pages by clicks, and coverage issues from GSC.
 *
 * SETUP:
 *  1. Same service account as GA4 (or a separate one)
 *  2. Enable the Search Console API in Google Cloud Console
 *  3. Add the service account email as an Owner or Full User in GSC
 *     (GSC → Settings → Users and permissions → Add user)
 *  4. Set env vars:
 *       GOOGLE_CLIENT_EMAIL   — service account email
 *       GOOGLE_PRIVATE_KEY    — service account private key (\\n escaped)
 *       GSC_SITE_URL          — exact URL as registered in GSC
 *                               (e.g. "https://www.yourclientdomain.com/" or "sc-domain:yourclientdomain.com")
 *
 * Usage:
 *   node scripts/gsc-pull.js
 *
 * Output: data/gsc-weekly-YYYY-MM-DD.json
 */

import { createSign } from 'node:crypto';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
const privateKey  = (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n');
const siteUrl     = process.env.GSC_SITE_URL;

if (!clientEmail || !privateKey) {
  console.error('\nMissing env vars: GOOGLE_CLIENT_EMAIL and GOOGLE_PRIVATE_KEY are required.\n');
  process.exit(1);
}

if (!siteUrl) {
  console.error('\nMissing env var: GSC_SITE_URL\n');
  console.error('Set this to the exact site URL as registered in Search Console.\n');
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
  const jwt = makeJWT('https://www.googleapis.com/auth/webmasters.readonly');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`,
  });
  if (!res.ok) throw new Error(`Auth failed: ${await res.text()}`);
  return (await res.json()).access_token;
}

async function searchAnalyticsQuery(token, body) {
  const encoded = encodeURIComponent(siteUrl);
  const res = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encoded}/searchAnalytics/query`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }
  );
  if (!res.ok) throw new Error(`Query failed: ${await res.text()}`);
  return res.json();
}

const endDate   = new Date().toISOString().split('T')[0];
const startDate = new Date(Date.now() - 28 * 86400000).toISOString().split('T')[0]; // 28 days

try {
  const token = await getToken();
  console.log('GSC auth OK');

  const [topQueries, topPages, lowCtrQueries] = await Promise.all([
    // Top queries by clicks
    searchAnalyticsQuery(token, {
      startDate,
      endDate,
      dimensions: ['query'],
      rowLimit: 50,
      orderBy: [{ fieldName: 'clicks', sortOrder: 'DESCENDING' }],
    }),
    // Top pages by clicks
    searchAnalyticsQuery(token, {
      startDate,
      endDate,
      dimensions: ['page'],
      rowLimit: 50,
      orderBy: [{ fieldName: 'clicks', sortOrder: 'DESCENDING' }],
    }),
    // High impressions, low CTR (opportunity queries)
    searchAnalyticsQuery(token, {
      startDate,
      endDate,
      dimensions: ['query'],
      dimensionFilterGroups: [{
        filters: [{ dimension: 'query', operator: 'notContains', expression: 'brand_name_here' }]
      }],
      rowLimit: 100,
      orderBy: [{ fieldName: 'impressions', sortOrder: 'DESCENDING' }],
    }),
  ]);

  // Find opportunity queries: position 4–20 with decent impressions
  const opportunities = (lowCtrQueries.rows ?? [])
    .filter(r => r.position >= 4 && r.position <= 20 && r.impressions >= 50)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 25);

  const output = {
    generatedAt: new Date().toISOString(),
    dateRange: { startDate, endDate },
    siteUrl,
    topQueries: (topQueries.rows ?? []).slice(0, 50).map(r => ({
      query: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: (r.ctr * 100).toFixed(1) + '%',
      position: r.position.toFixed(1),
    })),
    topPages: (topPages.rows ?? []).slice(0, 50).map(r => ({
      page: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: (r.ctr * 100).toFixed(1) + '%',
      position: r.position.toFixed(1),
    })),
    opportunities: opportunities.map(r => ({
      query: r.keys[0],
      impressions: r.impressions,
      clicks: r.clicks,
      position: r.position.toFixed(1),
      note: 'High impressions, position 4–20 — optimize page or add content targeting this query',
    })),
  };

  mkdirSync(join(ROOT, 'data'), { recursive: true });
  const dateStr = new Date().toISOString().split('T')[0];
  const outPath = join(ROOT, `data/gsc-weekly-${dateStr}.json`);
  writeFileSync(outPath, JSON.stringify(output, null, 2));

  console.log(`\nGSC pull complete → ${outPath}`);
  console.log(`Top query: "${output.topQueries[0]?.query ?? 'n/a'}" (${output.topQueries[0]?.clicks ?? 0} clicks)`);
  console.log(`Opportunities: ${output.opportunities.length} queries in position 4–20 with high impressions\n`);

} catch (err) {
  console.error(`\nGSC pull failed: ${err.message}\n`);
  process.exit(1);
}
