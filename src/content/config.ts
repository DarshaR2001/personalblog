// =============================================================================
// src/content/config.ts
//
// Astro Content Collections schema definitions.
// All collections are validated at build time via Zod — misconfigured
// frontmatter causes a clear type error rather than a silent runtime bug.
//
// Collections:
//   • blog       — written articles / audio essays
//   • portfolio  — project case-studies
// =============================================================================

import { defineCollection, z } from 'astro:content';

// ---------------------------------------------------------------------------
// Blog Collection
// ---------------------------------------------------------------------------
const blogCollection = defineCollection({
  type: 'content', // .md / .mdx files

  schema: z.object({
    /** Page <title> and card heading. */
    title: z.string().min(1, 'title is required'),

    /** Short summary shown in cards and <meta name="description">. */
    description: z.string().min(1, 'description is required'),

    /**
     * Publication date.
     * Accepts ISO 8601 strings in frontmatter ("2024-06-01") — Astro
     * coerces them to Date objects automatically via z.coerce.date().
     */
    pubDate: z.coerce.date(),

    /** Comma-free array of topic tags used for filtering / taxonomy. */
    tags: z.array(z.string()).default([]),

    /**
     * Optional relative path or URL to an accompanying audio track
     * (e.g. "/audio/ep-1.mp3").  Used by AudioPlayer.astro.
     */
    audioTrack: z.string().optional(),

    /**
     * When true the post is excluded from all listing pages and
     * static-path generation, but can still be previewed locally.
     */
    draft: z.boolean().default(false),

    /**
     * Optional hero / Open Graph image path.
     * Falls back to the global og-default.png in BaseLayout.astro.
     */
    ogImage: z.string().optional(),
  }),
});

// ---------------------------------------------------------------------------
// Portfolio Collection
// ---------------------------------------------------------------------------
const portfolioCollection = defineCollection({
  type: 'content', // .md / .mdx files

  schema: z.object({
    /** Project name shown as card title and page <h1>. */
    title: z.string().min(1, 'title is required'),

    /** One-line pitch used in cards and meta descriptions. */
    description: z.string().min(1, 'description is required'),

    /** Date the project was published / shipped. */
    pubDate: z.coerce.date(),

    /**
     * Live demo or repository URL.
     * Validated as a proper URL so typos surface at build time.
     */
    projectUrl: z.string().url('projectUrl must be a valid URL').optional(),

    /**
     * Relative path to the card thumbnail image (inside /public).
     * Example: "/images/portfolio/project-alpha.webp"
     */
    thumbnail: z.string().min(1, 'thumbnail path is required'),

    /** Technology / category tags for the filter nav. */
    tags: z.array(z.string()).default([]),

    /**
     * Optional featured flag — featured projects may get special
     * treatment on the homepage or at the top of the portfolio grid.
     */
    featured: z.boolean().default(false),
  }),
});

// ---------------------------------------------------------------------------
// Export — register collections with Astro
// ---------------------------------------------------------------------------
export const collections = {
  blog:      blogCollection,
  portfolio: portfolioCollection,
};
