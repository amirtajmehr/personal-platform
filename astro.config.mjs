// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// TODO(Amir): replace with the real domain once it is bought (see docs/PROJECT.md).
// It powers the sitemap, canonical URLs, RSS and JSON-LD.
const SITE_URL = process.env.SITE_URL ?? 'https://personal-platform.pages.dev';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  // The parked Music area (src/site.config.ts → FEATURES.music) stays out of the sitemap.
  integrations: [sitemap({ filter: (page) => !new URL(page).pathname.startsWith('/music') })],
  prefetch: true,
  // The About page became "Start here" (PW-R4). Old links keep working; public/_redirects sends a 301 on Cloudflare.
  redirects: { '/about': '/start-here' },

  // Astro hashes every inline script and style it emits and writes a CSP <meta>.
  // Extra headers (HSTS, frame-ancestors, ...) live in public/_headers.
  security: { csp: true },

  // Shiki writes inline styles that a hashed CSP blocks; Prism uses classes instead.
  markdown: { syntaxHighlight: 'prism' },

  vite: {
    plugins: [tailwindcss()],
    // Build-time only libraries (résumé PDF/DOCX, ChordPro parsing). Never shipped to the browser.
    ssr: { external: ['pdfkit', 'docx', 'chordsheetjs'] },
  },
});
