// @ts-check
import { defineConfig } from 'astro/config';

// The live address of the site, e.g. https://ahnafshikder.com (no trailing slash).
// Set SITE_URL when building for production; canonical, Open Graph and sitemap URLs come from it.
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  // Keep URLs as /blog.html and /post-*.html so the existing articles keep their links.
  build: { format: 'file' },
});
