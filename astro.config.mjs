// =============================================================================
// astro.config.mjs
//
// Astro project configuration for Personal Hub.
//
// Integrations:
//   • @astrojs/tailwind — Tailwind CSS with the config in tailwind.config.mjs
//   • @astrojs/mdx     — MDX support for interactive blog posts
//
// Site settings:
//   • site  — canonical base URL (used for OG tags, sitemap, canonical <link>)
//   • output — "static" (full SSG; swap to "server" for SSR)
//
// Image service:
//   • Built-in Sharp-based image optimisation (Astro 4 default)
// =============================================================================

import { defineConfig }    from 'astro/config';
import tailwind            from '@astrojs/tailwind';
import mdx                 from '@astrojs/mdx';

export default defineConfig({
  // ---------------------------------------------------------------------------
  // Canonical site URL.
  // IMPORTANT: Update this to your production domain before deploying.
  // Used by SeoHead.astro to build absolute canonical and OG URLs.
  // ---------------------------------------------------------------------------
  site: 'https://yourdomain.com',

  // ---------------------------------------------------------------------------
  // Output mode.
  // 'static'  — pre-renders every page at build time (default, fastest).
  // 'server'  — SSR; requires an adapter (e.g. @astrojs/node, @astrojs/vercel).
  // 'hybrid'  — opt pages in/out of SSR individually.
  // ---------------------------------------------------------------------------
  output: 'static',

  // ---------------------------------------------------------------------------
  // Integrations
  // ---------------------------------------------------------------------------
  integrations: [
    // Tailwind CSS — points to our custom tailwind.config.mjs
    tailwind({
      // applyBaseStyles: false prevents Astro from injecting its own
      // @tailwind base directive — our global.css already handles this.
      applyBaseStyles: false,
    }),

    // MDX — enables .mdx files in content collections and pages.
    // Component imports inside MDX work out of the box.
    mdx(),
  ],

  // ---------------------------------------------------------------------------
  // Markdown defaults (applies to both .md and .mdx files)
  // ---------------------------------------------------------------------------
  markdown: {
    // Shiki syntax highlighting — 'github-dark' for dark code blocks.
    shikiConfig: {
      theme:          'github-dark',
      langs:          [],
      wrap:           true,
      transformers:   [],
    },
  },

  // ---------------------------------------------------------------------------
  // Vite overrides (used by Astro's dev server and build pipeline)
  // ---------------------------------------------------------------------------
  vite: {
    // Silence the "can't resolve X" warnings from MDX for optional peer deps.
    resolve: {
      alias: {},
    },
    build: {
      // Raise the chunk-size warning threshold; our bundles are intentionally small.
      chunkSizeWarningLimit: 600,
    },
  },
});
