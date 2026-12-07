/**
 * fetch-area-photos.mjs
 *
 * For each area in areas.json that is missing a heroPhoto, fetches a
 * thumbnail from the Wikipedia REST API, downloads it to public/images/,
 * and writes heroPhoto + heroPhotoAlt back into areas.json.
 *
 * Run from project root:
 *   node scripts/fetch-area-photos.mjs
 *
 * Requires Node 18+ (native fetch). No npm installs needed.
 */

import fs from 'fs';
import path from 'path';
import https from 'https';
import http from 'http';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const AREAS_PATH = path.join(ROOT, 'src/data/areas.json');
const IMG_DIR = path.join(ROOT, 'public/images');

// Wikipedia API search terms — overrides where the area name alone won't find the right page
const WIKI_OVERRIDES = {
  'mott-haven':         'Mott Haven, Bronx',
  'fordham':            'Fordham, Bronx',
  'tremont':            'Tremont, Bronx',
  'riverdale':          'Riverdale, Bronx',
  'pelham-bay':         'Pelham Bay, Bronx',
  'parkchester':        'Parkchester, Bronx',
  'highbridge':         'Highbridge, Bronx',
  'morrisania':         'Morrisania, Bronx',
  'concourse':          'Grand Concourse, Bronx',
  'hunts-point':        'Hunts Point, Bronx',
  'soundview':          'Soundview, Bronx',
  'kingsbridge':        'Kingsbridge, Bronx',
  'throggs-neck':       'Throggs Neck',
  'co-op-city':         'Co-op City, Bronx',
  'wakefield':          'Wakefield, Bronx',
  'melrose':            'Melrose, Bronx',
  'port-morris':        'Port Morris, Bronx',
  'belmont':            'Belmont, Bronx',
  'norwood':            'Norwood, Bronx',
  'bedford-park':       'Bedford Park, Bronx',
  'east-tremont':       'East Tremont, Bronx',
  'morris-heights':     'Morris Heights, Bronx',
  'spuyten-duyvil':     'Spuyten Duyvil',
  'fieldston':          'Fieldston, Bronx',
  'marble-hill':        'Marble Hill, Manhattan',
  'westchester-square': 'Westchester Square, Bronx',
  'morris-park':        'Morris Park, Bronx',
  'city-island':        'City Island, Bronx',
  'castle-hill':        'Castle Hill, Bronx',
  'van-nest':           'Van Nest, Bronx',
  'longwood':           'Longwood, Bronx',
  'clason-point':       'Clason Point, Bronx',
  'university-heights': 'University Heights, Bronx',
  'country-club':       'Country Club, Bronx',
  'baychester':         'Baychester, Bronx',
  'woodlawn':           'Woodlawn, Bronx',
  'claremont':          'Claremont Village, Bronx',
  'mount-vernon':       'Mount Vernon, New York',
  'yonkers':            'Yonkers, New York',
  'new-rochelle':       'New Rochelle, New York',
  'white-plains':       'White Plains, New York',
  'bronxville':         'Bronxville, New York',
  'tarrytown':          'Tarrytown, New York',
  'pleasantville':      'Pleasantville, New York',
  'hawthorne':          'Hawthorne, New York',
  'eastchester':        'Eastchester, New York',
  'hastings-on-hudson': 'Hastings-on-Hudson, New York',
  'pelham':             'Pelham, New York',
  'larchmont':          'Larchmont, New York',
  'greenburgh':         'Greenburgh, New York',
  'hartsdale':          'Hartsdale, New York',
  'scarsdale':          'Scarsdale, New York',
  'tuckahoe':           'Tuckahoe, New York',
  'sleepy-hollow':      'Sleepy Hollow, New York',
  'elmsford':           'Elmsford, New York',
  'irvington':          'Irvington, New York',
  'mount-pleasant':     'Mount Pleasant, New York',
  'briarcliff-manor':   'Briarcliff Manor, New York',
  'chappaqua':          'Chappaqua, New York',
};

function slugToFilename(slug, ext) {
  return `${slug}-neighborhood.${ext}`;
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const proto = url.startsWith('https') ? https : http;
    const file = fs.createWriteStream(dest);
    proto.get(url, { headers: { 'User-Agent': 'VinnysPipeRepair/1.0 (site build script)' } }, res => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        fs.unlinkSync(dest);
        return downloadFile(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        file.close();
        fs.unlinkSync(dest);
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', err => {
      file.close();
      try { fs.unlinkSync(dest); } catch {}
      reject(err);
    });
  });
}

async function fetchWikiSummary(title) {
  const encoded = encodeURIComponent(title.replace(/ /g, '_'));
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encoded}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'VinnysPipeRepair/1.0 (site build script; contact: vinnysplumbing@gmail.com)' }
  });
  if (!res.ok) throw new Error(`Wiki API ${res.status} for "${title}"`);
  return res.json();
}

async function processArea(area) {
  if (area.heroPhoto) {
    console.log(`  SKIP  ${area.slug} — already has photo`);
    return null;
  }

  const wikiTitle = WIKI_OVERRIDES[area.slug] || area.name;

  let summary;
  try {
    summary = await fetchWikiSummary(wikiTitle);
  } catch (err) {
    console.log(`  FAIL  ${area.slug} — wiki fetch error: ${err.message}`);
    return null;
  }

  const thumb = summary.thumbnail?.source || null;
  if (!thumb) {
    console.log(`  SKIP  ${area.slug} — no thumbnail on wiki page for "${wikiTitle}"`);
    return null;
  }

  // Determine file extension
  const extMatch = thumb.match(/\.(jpg|jpeg|png|gif|webp|svg)/i);
  const ext = extMatch ? extMatch[1].toLowerCase().replace('jpeg', 'jpg') : 'jpg';

  // Skip SVGs — they're usually maps/icons, not photos
  if (ext === 'svg') {
    console.log(`  SKIP  ${area.slug} — thumbnail is SVG (map/icon), skipping`);
    return null;
  }

  const filename = slugToFilename(area.slug, ext);
  const destPath = path.join(IMG_DIR, filename);
  const publicPath = `/images/${filename}`;

  // Download
  try {
    await downloadFile(thumb, destPath);
  } catch (err) {
    console.log(`  FAIL  ${area.slug} — download error: ${err.message}`);
    return null;
  }

  const description = summary.description || `${area.name}, ${area.borough}`;
  const altText = `${area.name} neighborhood — ${description}`;

  console.log(`  OK    ${area.slug} → ${filename}`);
  return { slug: area.slug, heroPhoto: publicPath, heroPhotoAlt: altText };
}

async function main() {
  if (!fs.existsSync(IMG_DIR)) {
    console.error(`Image directory not found: ${IMG_DIR}`);
    process.exit(1);
  }

  const areasData = JSON.parse(fs.readFileSync(AREAS_PATH, 'utf8'));
  const allAreas = areasData.groups.flatMap(g => g.areas);
  const missing = allAreas.filter(a => !a.heroPhoto);

  console.log(`\nFetching photos for ${missing.length} areas missing heroPhoto...\n`);

  const results = [];
  for (const area of missing) {
    const result = await processArea(area);
    if (result) results.push(result);
    // Small delay to be polite to Wikipedia API
    await new Promise(r => setTimeout(r, 600));
  }

  if (results.length === 0) {
    console.log('\nNo photos fetched — nothing to update.');
    return;
  }

  // Build a lookup for fast updates
  const updates = {};
  results.forEach(r => { updates[r.slug] = r; });

  // Patch areas.json in-place
  areasData.groups.forEach(group => {
    group.areas.forEach(area => {
      if (updates[area.slug]) {
        area.heroPhoto = updates[area.slug].heroPhoto;
        area.heroPhotoAlt = updates[area.slug].heroPhotoAlt;
      }
    });
  });

  fs.writeFileSync(AREAS_PATH, JSON.stringify(areasData, null, 2), 'utf8');

  console.log(`\nDone. ${results.length} photos fetched and areas.json updated.`);
  console.log('\nAreas still missing photos (no Wikipedia thumbnail found):');
  const stillMissing = allAreas.filter(a => !a.heroPhoto);
  if (stillMissing.length === 0) {
    console.log('  None — all areas have photos!');
  } else {
    stillMissing.forEach(a => console.log(`  ${a.slug}`));
  }
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
