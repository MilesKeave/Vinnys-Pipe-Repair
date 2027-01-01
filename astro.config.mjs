// Vinny's Pipe Repair & Drain Cleaning — vinnyspiperepairdraincleaning.com
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { readFileSync } from 'node:fs';

// Read jobs.json at build time to find areas with published stories
const jobsData = JSON.parse(readFileSync('./src/data/jobs.json', 'utf-8'));
const areasWithJobs = new Set(
  jobsData.jobs
    .filter((j) => j.published !== false)
    .map((j) => j.areaSlug)
);

export default defineConfig({
  site: 'https://www.vinnyspiperepairdraincleaning.com',
  output: 'static',
  adapter: vercel(),
  security: { checkOrigin: false },
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (page) => {
      if (page.includes('/contact-success') || page.includes('/privacy-policy')) return false;
      // Exclude area pages with no published job stories (they are noindexed)
      const areaMatch = page.match(/\/service-areas\/([^/]+)\/$/);
      if (areaMatch && !areasWithJobs.has(areaMatch[1])) return false;
      return true;
    },
  })],
  redirects: {
    // Sitemap alias
    '/sitemap.xml': '/sitemap-index.xml',

    // ── Authority preservation: existing indexed URLs on vinnyspiperepairdraincleaning.com
    // 301 these to new equivalents so any ranking signals carry over.

    // Old contact page
    '/contact-us/': '/contact/',

    // Old WordPress about/services pages
    '/about-us/': '/about/',
    '/services/plumbing-services/': '/services/',

    // Old blog posts → now pointing to their direct new equivalents
    '/how-to-choose-plumber-bronx-westchester-queens/': '/blog/how-to-choose-the-right-plumber-bronx/',
    '/plumbing-maintenance-tips-homeowners/': '/blog/plumbing-maintenance-tips-prevent-expensive-repairs/',
    '/common-plumbing-problems-new-york-homes/': '/blog/common-plumbing-problems-new-york-homes/',

    // Blank WordPress placeholder posts — 301 to blog index to deindex them
    '/x/': '/blog/',
    '/x-2/': '/blog/',
    '/x-3/': '/blog/',
    '/x-4/': '/blog/',
    '/x-5/': '/blog/',

    // WordPress junk pages
    '/pricing-plan/': '/contact/',
    '/our-team/': '/about/',
    '/video-gallery/': '/',
    '/image-gallery/': '/',
    '/home-video/': '/',
    '/home-slider/': '/',
  },
});
