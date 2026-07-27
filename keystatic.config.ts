// =============================================================================
// keystatic.config.ts
//
// Keystatic CMS configuration for Personal Hub.
//
// Uses fields.document() for rich-text — the stable, universally-available
// Keystatic field (fields.markdoc was renamed/removed in some versions).
//
// Storage:
//   local  — reads/writes files directly on disk (development)
//   github — commits via GitHub API + OAuth (production)
// =============================================================================

import { config, fields, collection } from '@keystatic/core';

// ---------------------------------------------------------------------------
// Storage mode — local in dev, GitHub in production
// ---------------------------------------------------------------------------
const isProd = import.meta.env.PROD;

const storage = isProd
  ? ({
      kind: 'github' as const,
      repo: {
        owner: 'darsharanasinghe',   // ← your GitHub username
        name:  'personal-hub',       // ← your repository name
      },
    })
  : ({ kind: 'local' as const });

// ---------------------------------------------------------------------------
// Keystatic configuration
// ---------------------------------------------------------------------------
export default config({
  storage,

  ui: {
    brand: {
      name: 'Personal Hub Admin',
    },
    navigation: {
      Content: ['blog', 'portfolio'],
    },
  },

  collections: {
    // =========================================================================
    // BLOG COLLECTION
    // Mirrors: src/content/config.ts → blogCollection
    // Output:  src/content/blog/<slug>.mdx
    // =========================================================================
    blog: collection({
      label: 'Blog Posts',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },

      schema: {
        title: fields.slug({
          name: {
            label: 'Title',
            description: 'Post title — also generates the URL slug.',
            validation: { isRequired: true },
          },
        }),

        description: fields.text({
          label: 'Description',
          description: 'Short summary for cards, meta tags, and social previews.',
          validation: { isRequired: true, length: { min: 10, max: 300 } },
          multiline: true,
        }),

        pubDate: fields.date({
          label: 'Publication Date',
          description: 'ISO date (YYYY-MM-DD). Controls sort order.',
          validation: { isRequired: true },
          defaultValue: { kind: 'today' },
        }),

        tags: fields.array(
          fields.text({ label: 'Tag', validation: { isRequired: true } }),
          {
            label: 'Tags',
            description: 'Topic tags for categorization and filtering.',
            itemLabel: (props) => props.value || 'New Tag',
          }
        ),

        audioTrack: fields.text({
          label: 'Audio Track URL',
          description: 'Relative path to an MP3 (e.g. /audio/ep-1.mp3). Leave blank for no audio.',
        }),

        draft: fields.checkbox({
          label: 'Draft',
          description: 'When checked, this post is hidden from listings.',
          defaultValue: false,
        }),

        ogImage: fields.text({
          label: 'OG Image Path',
          description: 'Path to Open Graph image (e.g. /images/blog/post-og.webp). Falls back to global default.',
        }),

        // Rich-text body — uses fields.document() (stable across all Keystatic versions)
        content: fields.document({
          label: 'Post Body',
          description: 'Write the full post content using the rich-text editor.',
          formatting: {
            inlineMarks: {
              bold: true,
              italic: true,
              strikethrough: true,
              code: true,
            },
            listTypes: { ordered: true, unordered: true },
            headingLevels: [2, 3, 4],
            blockTypes: { blockquote: true, code: true },
            softBreaks: true,
          },
          dividers: true,
          links: true,
          images: {
            directory: 'public/images/blog',
            publicPath: '/images/blog/',
          },
        }),
      },
    }),

    // =========================================================================
    // PORTFOLIO COLLECTION
    // Mirrors: src/content/config.ts → portfolioCollection
    // Output:  src/content/portfolio/<slug>.md
    // =========================================================================
    portfolio: collection({
      label: 'Portfolio Projects',
      slugField: 'title',
      path: 'src/content/portfolio/*',
      format: { contentField: 'content' },

      schema: {
        title: fields.slug({
          name: {
            label: 'Project Title',
            description: 'Name of the project — also generates the URL slug.',
            validation: { isRequired: true },
          },
        }),

        description: fields.text({
          label: 'Description',
          description: 'One-line pitch for cards and meta descriptions.',
          validation: { isRequired: true, length: { min: 10, max: 500 } },
          multiline: true,
        }),

        pubDate: fields.date({
          label: 'Ship Date',
          description: 'When the project was published or shipped.',
          validation: { isRequired: true },
          defaultValue: { kind: 'today' },
        }),

        projectUrl: fields.url({
          label: 'Project URL',
          description: 'Live demo or repository URL.',
        }),

        thumbnail: fields.image({
          label: 'Thumbnail Image',
          description: 'Card thumbnail for the portfolio grid (16:9 recommended).',
          directory: 'public/images/portfolio',
          publicPath: '/images/portfolio/',
          validation: { isRequired: true },
        }),

        tags: fields.array(
          fields.text({ label: 'Tag', validation: { isRequired: true } }),
          {
            label: 'Tags',
            description: 'Technology or category tags for filter navigation.',
            itemLabel: (props) => props.value || 'New Tag',
          }
        ),

        featured: fields.checkbox({
          label: 'Featured',
          description: 'Featured projects appear on the homepage.',
          defaultValue: false,
        }),

        // Rich-text body for the project case study
        content: fields.document({
          label: 'Case Study Body',
          description: 'Full write-up — architecture, features, lessons learned.',
          formatting: {
            inlineMarks: {
              bold: true,
              italic: true,
              strikethrough: true,
              code: true,
            },
            listTypes: { ordered: true, unordered: true },
            headingLevels: [2, 3, 4],
            blockTypes: { blockquote: true, code: true },
            softBreaks: true,
          },
          dividers: true,
          links: true,
          images: {
            directory: 'public/images/portfolio',
            publicPath: '/images/portfolio/',
          },
        }),
      },
    }),
  },
});
