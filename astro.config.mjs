// =============================================================================
// astro.config.mjs
//
// Astro project configuration for Personal Hub.
//
// Integrations:
//   • @astrojs/tailwind  — Tailwind CSS with the config in tailwind.config.mjs
//   • @astrojs/mdx       — MDX support for interactive blog posts
//   • @astrojs/react     — React runtime (required by Keystatic's admin UI)
//   • @keystatic/astro   — Keystatic CMS integration (mounts at /keystatic)
//   • @astrojs/node      — Node.js SSR adapter for hybrid mode middleware
//
// Site settings:
//   • site   — canonical base URL (used for OG tags, sitemap, canonical <link>)
//   • output — "hybrid" (mostly static, with server routes for Keystatic admin)
// =============================================================================

import { defineConfig }    from 'astro/config';
import tailwind            from '@astrojs/tailwind';
import mdx                 from '@astrojs/mdx';
import react               from '@astrojs/react';
import keystatic           from '@keystatic/astro';
import node                from '@astrojs/node';

export default defineConfig({
  // ---------------------------------------------------------------------------
  // Canonical site URL.
  // ---------------------------------------------------------------------------
  site: 'https://yourdomain.com',

  // ---------------------------------------------------------------------------
  // Output mode and SSR adapter.
  // 'hybrid' requires an adapter to bootstrap the middleware virtual module system.
  // ---------------------------------------------------------------------------
  output: 'hybrid',
  adapter: node({
    mode: 'standalone',
  }),

  // ---------------------------------------------------------------------------
  // Integrations
  // ---------------------------------------------------------------------------
  integrations: [
    // Tailwind CSS — points to our custom tailwind.config.mjs
    tailwind({
      applyBaseStyles: false,
    }),

    // MDX — enables .mdx files in content collections and pages.
    mdx(),

    // React — required for Keystatic's admin UI components.
    react(),

    // Keystatic CMS — mounts the admin dashboard at /keystatic.
    keystatic(),
  ],

  // ---------------------------------------------------------------------------
  // Markdown defaults (applies to both .md and .mdx files)
  // ---------------------------------------------------------------------------
  markdown: {
    shikiConfig: {
      theme:          'github-dark',
      langs:          [],
      wrap:           true,
      transformers:   [],
    },
  },

  // ---------------------------------------------------------------------------
  // Vite overrides
  // ---------------------------------------------------------------------------
  vite: {
    resolve: {
      alias: {},
    },
    build: {
      chunkSizeWarningLimit: 600,
    },
  },
});
