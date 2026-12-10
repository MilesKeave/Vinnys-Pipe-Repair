import type { APIRoute } from 'astro';
import { createSign } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export const prerender = false;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function escHtml(str: unknown): string {
  return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function b64url(buf: Buffer | string): string {
  return Buffer.from(buf).toString('base64')
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function makeJWT(clientEmail: string, privateKey: string, scope: string): string {
  const now = Math.floor(Date.now() / 1000);
  const header  = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const payload = b64url(JSON.stringify({
    iss: clientEmail, scope,
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600, iat: now,
  }));
  const signing = `${header}.${payload}`;
  const sign = createSign('RSA-SHA256');
  sign.update(signing);
  return `${signing}.${b64url(sign.sign(privateKey))}`;
}

async function getAccessToken(scope: string): Promise<string> {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL ?? '';
  const privateKey  = (process.env.GOOGLE_PRIVATE_KEY ?? '').replace(/\\n/g, '\n');
  const jwt = makeJWT(clientEmail, privateKey, scope);
  const resp = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });
  const data: any = await resp.json();
  if (!data.access_token) throw new Error(`Token error: ${JSON.stringify(data)}`);
  return data.access_token;
}

function parseCookies(cookieHeader: string | null): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(';')) {
    const [k, ...vs] = part.trim().split('=');
    cookies[k.trim()] = vs.join('=').trim();
  }
  return cookies;
}

// ---------------------------------------------------------------------------
// Data helpers — read from src/data at runtime
// ---------------------------------------------------------------------------

function dataPath(filename: string): string {
  return resolve(process.cwd(), 'src/data', filename);
}

function readJson(filename: string): any {
  return JSON.parse(readFileSync(dataPath(filename), 'utf8'));
}

function buildCoverageData(): Record<string, Record<string, number>> {
  const jobsRaw = readJson('jobs.json');
  const jobs = (jobsRaw.jobs ?? []).filter((j: any) => j.published !== false);
  const counts: Record<string, Record<string, number>> = {};
  for (const job of jobs) {
    if (!counts[job.areaSlug]) counts[job.areaSlug] = {};
    for (const svc of (job.services ?? [])) {
      counts[job.areaSlug][svc] = (counts[job.areaSlug][svc] || 0) + 1;
    }
  }
  return counts;
}

function renderCoverageTable(): string {
  const servicesRaw = readJson('services.json');
  const services = (Array.isArray(servicesRaw) ? servicesRaw : []).filter((s: any) => s.slug !== 'emergency-service');
  const areasRaw = readJson('areas.json');
  const allAreas = (areasRaw.groups ?? []).flatMap((g: any) => g.areas ?? []);
  const counts = buildCoverageData();

  const headers = services.map((s: any) =>
    `<th style="padding:6px 10px;font-size:.8rem;font-weight:600;text-align:center;white-space:nowrap;">${escHtml(s.name)}</th>`
  ).join('');

  const rows = allAreas.map((area: any) => {
    const cells = services.map((svc: any) => {
      const cnt = (counts[area.slug] ?? {})[svc.slug] ?? 0;
      const emoji = cnt >= 2 ? '🟢' : cnt === 1 ? '🟡' : '🔴';
      return `<td style="text-align:center;font-size:1.2rem;padding:6px 10px;">${emoji}</td>`;
    }).join('');
    return `<tr style="border-bottom:1px solid #222;">
      <td style="padding:6px 12px;white-space:nowrap;">${escHtml(area.name)}</td>
      ${cells}
    </tr>`;
  }).join('');

  return `
    <div style="overflow-x:auto;">
    <table style="border-collapse:collapse;width:100%;font-size:.9rem;">
      <thead>
        <tr style="border-bottom:1px solid #333;">
          <th style="padding:6px 12px;text-align:left;font-size:.8rem;font-weight:600;">Area</th>
          ${headers}
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    </div>
    <p style="margin:.75rem 0 0;font-size:.75rem;color:#888;">🟢 2+ stories &nbsp;🟡 1 story &nbsp;🔴 0 stories</p>
  `;
}

function renderGBPTracker(): string {
  let posts: any[] = [];
  try {
    const gbpRaw = readJson('gbp-posts.json');
    posts = gbpRaw.posts ?? gbpRaw ?? [];
  } catch { return '<p style="color:#888;">No GBP posts data found.</p>'; }

  let firstUnpostedIdx = -1;
  const rows = posts.map((post: any, i: number) => {
    const isPosted = post.posted === true || post.postedConfirmed === true;
    if (!isPosted && firstUnpostedIdx === -1) firstUnpostedIdx = i;
    const highlight = !isPosted && i === firstUnpostedIdx ? 'background:#1a2f4a;' : '';
    const statusBadge = isPosted
      ? '<span style="color:#4ade80;font-weight:600;">Posted</span>'
      : i === firstUnpostedIdx
      ? '<span style="color:#60a5fa;font-weight:700;">→ Next up</span>'
      : '<span style="color:#6b7280;">Pending</span>';

    return `<tr style="${highlight}border-bottom:1px solid #222;">
      <td style="padding:6px 10px;text-align:center;color:#888;">Wk ${escHtml(post.week)}</td>
      <td style="padding:6px 10px;white-space:nowrap;">${escHtml(post.area ?? '')}</td>
      <td style="padding:6px 10px;">${escHtml(post.title ?? '')}</td>
      <td style="padding:6px 10px;text-align:center;">${statusBadge}</td>
    </tr>`;
  }).join('');

  return `
    <div style="overflow-x:auto;">
    <table style="border-collapse:collapse;width:100%;font-size:.85rem;">
      <thead>
        <tr style="border-bottom:1px solid #444;color:#888;font-size:.75rem;">
          <th style="padding:6px 10px;">Week</th>
          <th style="padding:6px 10px;text-align:left;">Area</th>
          <th style="padding:6px 10px;text-align:left;">Title</th>
          <th style="padding:6px 10px;text-align:center;">Status</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    </div>
  `;
}

// ---------------------------------------------------------------------------
// HTML rendering
// ---------------------------------------------------------------------------

function renderPasswordForm(businessName: string, error = ''): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Admin — ${escHtml(businessName)}</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:#0d0d0d;color:#e5e5e5;font-family:system-ui,sans-serif;min-height:100vh;display:flex;align-items:center;justify-content:center}
  .card{background:#1a1a1a;border:1px solid #2a2a2a;border-radius:12px;padding:2.5rem 2rem;width:100%;max-width:360px}
  h1{font-size:1.25rem;font-weight:700;margin-bottom:1.5rem;color:#fff}
  label{display:block;font-size:.85rem;color:#888;margin-bottom:.4rem}
  input[type=password]{width:100%;background:#111;border:1px solid #333;border-radius:6px;padding:.6rem .8rem;color:#e5e5e5;font-size:1rem}
  button{margin-top:1rem;width:100%;background:#2563eb;color:#fff;border:none;border-radius:6px;padding:.7rem 1rem;font-size:1rem;font-weight:600;cursor:pointer}
  .error{margin-top:.75rem;font-size:.85rem;color:#f87171;text-align:center}
</style>
</head>
<body>
  <div class="card">
    <h1>${escHtml(businessName)} Admin</h1>
    <form method="POST" action="/api/admin/">
      <label for="password">Password</label>
      <input type="password" id="password" name="password" autofocus />
      <button type="submit">Sign in</button>
      ${error ? `<div class="error">${escHtml(error)}</div>` : ''}
    </form>
  </div>
</body>
</html>`;
}

function renderDashboard(businessName: string, gscData: any, ga4Data: any): string {
  const coverageHtml = renderCoverageTable();
  const gbpHtml      = renderGBPTracker();

  const gscSection = gscData
    ? `<section class="card">
        <h2>Search (GSC) — 28 days</h2>
        <p style="font-size:.85rem;color:#888;margin:.5rem 0 1rem;">
          Clicks: ${gscData.totalsData?.rows?.[0]?.clicks ?? 0} &nbsp;|&nbsp;
          Impressions: ${gscData.totalsData?.rows?.[0]?.impressions ?? 0}
        </p>
        <table style="border-collapse:collapse;width:100%;font-size:.85rem;">
          <thead><tr style="color:#888;font-size:.75rem;border-bottom:1px solid #333;">
            <th style="padding:4px 8px;text-align:left;">Query</th>
            <th style="padding:4px 8px;text-align:right;">Clicks</th>
            <th style="padding:4px 8px;text-align:right;">Impr</th>
            <th style="padding:4px 8px;text-align:right;">Pos</th>
          </tr></thead>
          <tbody>
            ${(gscData.queriesData?.rows ?? []).map((r: any) => `
              <tr style="border-bottom:1px solid #222;">
                <td style="padding:5px 8px;">${escHtml(r.keys?.[0] ?? '')}</td>
                <td style="padding:5px 8px;text-align:right;">${r.clicks}</td>
                <td style="padding:5px 8px;text-align:right;">${r.impressions}</td>
                <td style="padding:5px 8px;text-align:right;">${(+r.position).toFixed(1)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </section>`
    : `<section class="card"><h2>Search (GSC)</h2>
        <p style="color:#888;font-size:.85rem;margin-top:.5rem;">
          GSC not configured. Set GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY, and GSC_SITE_URL env vars.
        </p>
      </section>`;

  const ga4Section = ga4Data
    ? `<section class="card">
        <h2>Organic Traffic (GA4) — 28 days</h2>
        <table style="border-collapse:collapse;width:100%;font-size:.85rem;margin-top:.75rem;">
          <thead><tr style="color:#888;font-size:.75rem;border-bottom:1px solid #333;">
            <th style="padding:4px 8px;text-align:left;">Page</th>
            <th style="padding:4px 8px;text-align:right;">Sessions</th>
            <th style="padding:4px 8px;text-align:right;">Users</th>
          </tr></thead>
          <tbody>
            ${(ga4Data?.rows ?? []).map((r: any) => `
              <tr style="border-bottom:1px solid #222;">
                <td style="padding:5px 8px;font-size:.8rem;">${escHtml(r.dimensionValues?.[0]?.value ?? '')}</td>
                <td style="padding:5px 8px;text-align:right;">${r.metricValues?.[0]?.value ?? 0}</td>
                <td style="padding:5px 8px;text-align:right;">${r.metricValues?.[1]?.value ?? 0}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </section>`
    : `<section class="card"><h2>Organic Traffic (GA4)</h2>
        <p style="color:#888;font-size:.85rem;margin-top:.5rem;">
          GA4 not configured. Set GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY, and GA4_PROPERTY_ID env vars.
        </p>
      </section>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Admin — ${escHtml(businessName)}</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:#0d0d0d;color:#e5e5e5;font-family:system-ui,sans-serif;padding:2rem 1rem;max-width:1100px;margin:0 auto}
  h1{font-size:1.4rem;font-weight:700;margin-bottom:1.5rem}
  h2{font-size:1rem;font-weight:700;margin-bottom:.5rem;color:#fff}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(460px,1fr));gap:1rem}
  .card{background:#111;border:1px solid #222;border-radius:10px;padding:1.25rem}
  .signout{font-size:.8rem;color:#888;text-decoration:none;margin-left:1rem}
  .signout:hover{color:#ccc}
</style>
</head>
<body>
  <h1>${escHtml(businessName)} Admin <a href="/api/admin/?signout=1" class="signout">Sign out</a></h1>
  <div class="grid">
    <section class="card"><h2>Job Story Coverage</h2>${coverageHtml}</section>
    <section class="card"><h2>GBP Post Queue</h2>${gbpHtml}</section>
    ${gscSection}
    ${ga4Section}
  </div>
</body>
</html>`;
}

// ---------------------------------------------------------------------------
// Astro API route handlers
// ---------------------------------------------------------------------------

const HTML = { 'Content-Type': 'text/html; charset=utf-8' };

async function handleRequest(request: Request): Promise<Response> {
  const ADMIN_PASSWORD = import.meta.env.ADMIN_PASSWORD;
  if (!ADMIN_PASSWORD) {
    return new Response('ADMIN_PASSWORD env var not set.', { status: 500 });
  }

  const business = readJson('business.json');
  const businessName: string = business.name ?? 'Admin';
  const url = new URL(request.url);
  const cookies = parseCookies(request.headers.get('cookie'));
  const isAuthed = cookies.admin_auth === ADMIN_PASSWORD;

  // Sign out
  if (url.searchParams.get('signout') === '1') {
    return new Response(null, {
      status: 302,
      headers: {
        'Set-Cookie': 'admin_auth=; HttpOnly; Path=/; Max-Age=0',
        Location: '/api/admin/',
      },
    });
  }

  // POST — login
  if (request.method === 'POST') {
    const formData = await request.formData();
    const password = (formData.get('password') as string | null) ?? '';
    if (password === ADMIN_PASSWORD) {
      return new Response(null, {
        status: 302,
        headers: {
          'Set-Cookie': `admin_auth=${ADMIN_PASSWORD}; HttpOnly; Path=/; Max-Age=86400; SameSite=Strict`,
          Location: '/api/admin/',
        },
      });
    }
    return new Response(renderPasswordForm(businessName, 'Wrong password'), {
      status: 200,
      headers: HTML,
    });
  }

  // Not authed — show login
  if (!isAuthed) {
    return new Response(renderPasswordForm(businessName), { status: 200, headers: HTML });
  }

  // Authed — load data
  let gscData = null;
  let ga4Data = null;

  try {
    if (import.meta.env.GOOGLE_CLIENT_EMAIL && import.meta.env.GOOGLE_PRIVATE_KEY) {
      const gscToken = await getAccessToken('https://www.googleapis.com/auth/webmasters.readonly');
      const siteUrl  = import.meta.env.GSC_SITE_URL ?? business.url;
      const gscBase  = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`;
      const end   = new Date();
      const start = new Date(end);
      start.setDate(start.getDate() - 28);
      const fmt = (d: Date) => d.toISOString().split('T')[0];
      const dateRange = { startDate: fmt(start), endDate: fmt(end) };

      const [totalsRes, queriesRes] = await Promise.all([
        fetch(gscBase, { method: 'POST', headers: { Authorization: `Bearer ${gscToken}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ ...dateRange, dimensions: [] }) }),
        fetch(gscBase, { method: 'POST', headers: { Authorization: `Bearer ${gscToken}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ ...dateRange, dimensions: ['query'], rowLimit: 10, orderBy: [{ fieldName: 'clicks', sortOrder: 'DESCENDING' }] }) }),
      ]);
      gscData = { totalsData: await totalsRes.json(), queriesData: await queriesRes.json() };
    }
  } catch (e: any) { console.error('GSC error:', e.message); }

  try {
    if (import.meta.env.GOOGLE_CLIENT_EMAIL && import.meta.env.GOOGLE_PRIVATE_KEY && import.meta.env.GA4_PROPERTY_ID) {
      const ga4Token = await getAccessToken('https://www.googleapis.com/auth/analytics.readonly');
      const ga4Resp = await fetch(
        `https://analyticsdata.googleapis.com/v1beta/properties/${import.meta.env.GA4_PROPERTY_ID}:runReport`,
        {
          method: 'POST',
          headers: { Authorization: `Bearer ${ga4Token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            dateRanges: [{ startDate: '28daysAgo', endDate: 'today' }],
            dimensions: [{ name: 'landingPage' }],
            metrics: [{ name: 'sessions' }, { name: 'totalUsers' }],
            limit: 10,
            orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          }),
        }
      );
      ga4Data = await ga4Resp.json();
    }
  } catch (e: any) { console.error('GA4 error:', e.message); }

  return new Response(renderDashboard(businessName, gscData, ga4Data), { status: 200, headers: HTML });
}

export const GET: APIRoute  = ({ request }) => handleRequest(request);
export const POST: APIRoute = ({ request }) => handleRequest(request);
