// Vinny's Pipe Repair & Drain Cleaning — vinnyspiperepairdraincleaning.com
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.vinnyspiperepairdraincleaning.com',
  output: 'static',
  adapter: vercel(),
  security: { checkOrigin: false },
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (page) => !page.includes('/contact-success') && !page.includes('/privacy-policy'),
  })],
  redirects: {
    // Sitemap alias
    '/sitemap.xml': '/sitemap-index.xml',

    // ── Authority preservation: existing indexed URLs on vinnyspiperepairdraincleaning.com
    // 301 these to new equivalents so any ranking signals carry over.

    // Old contact page
    '/contact-us': '/contact/',
    '/contact-us/': '/contact/',

    // Old WordPress about/services pages
    '/about-us': '/about/',
    '/about-us/': '/about/',
    '/services/plumbing-services': '/services/',
    '/services/plumbing-services/': '/services/',

    // Old blog posts → now pointing to their direct new equivalents
    '/how-to-choose-plumber-bronx-westchester-queens': '/blog/how-to-choose-the-right-plumber-bronx/',
    '/how-to-choose-plumber-bronx-westchester-queens/': '/blog/how-to-choose-the-right-plumber-bronx/',
    '/plumbing-maintenance-tips-homeowners': '/blog/plumbing-maintenance-tips-prevent-expensive-repairs/',
    '/plumbing-maintenance-tips-homeowners/': '/blog/plumbing-maintenance-tips-prevent-expensive-repairs/',
    '/common-plumbing-problems-new-york-homes': '/blog/common-plumbing-problems-new-york-homes/',
    '/common-plumbing-problems-new-york-homes/': '/blog/common-plumbing-problems-new-york-homes/',

    // Blank WordPress placeholder posts — 301 to blog index to deindex them
    '/x': '/blog/',
    '/x/': '/blog/',
    '/x-2': '/blog/',
    '/x-2/': '/blog/',
    '/x-3': '/blog/',
    '/x-3/': '/blog/',
    '/x-4': '/blog/',
    '/x-4/': '/blog/',
    '/x-5': '/blog/',
    '/x-5/': '/blog/',

    // WordPress junk pages
    '/pricing-plan': '/contact/',
    '/pricing-plan/': '/contact/',
    '/our-team': '/about/',
    '/our-team/': '/about/',
    '/video-gallery': '/',
    '/video-gallery/': '/',
    '/image-gallery': '/',
    '/image-gallery/': '/',
    '/home-video': '/',
    '/home-video/': '/',
    '/home-slider': '/',
    '/home-slider/': '/',
  },
});
