// =============================================================================
// tailwind.config.mjs
// Tailwind CSS v3 configuration for the Personal Hub Astro project.
//
// Key decisions:
//  - darkMode: 'class'  → theme switching is controlled by a JS-set CSS class
//    on <html>, not the OS media query alone. This allows user preference to
//    persist via localStorage and prevents FOUC when combined with the inline
//    script in BaseLayout.astro.
//  - content paths scan every file type that Tailwind can extract class names
//    from in an Astro + TypeScript project.
// =============================================================================

/** @type {import('tailwindcss').Config} */
export default {
  // ---------------------------------------------------------------------------
  // Dark mode strategy
  // 'class' means Tailwind generates dark: variants only when an ancestor
  // element (typically <html>) has the class "dark". This is controlled
  // programmatically via the FOUC-prevention script in BaseLayout.astro.
  // ---------------------------------------------------------------------------
  darkMode: 'class',

  // ---------------------------------------------------------------------------
  // Content paths — tell Tailwind where to scan for class names.
  // Covers all standard Astro, TypeScript, JavaScript, and Markdown sources.
  // ---------------------------------------------------------------------------
  content: [
    // Astro project source
    './src/**/*.{astro,html,js,jsx,ts,tsx}',
    // Markdown / MDX content (blog posts, portfolio entries, etc.)
    './src/**/*.{md,mdx}',
    // Public directory HTML files (if any)
    './public/**/*.html',
  ],

  // ---------------------------------------------------------------------------
  // Theme extensions — augment (not replace) Tailwind defaults.
  // ---------------------------------------------------------------------------
  theme: {
    extend: {
      // Font family — Inter as the primary sans-serif stack.
      // Load via <link> in BaseLayout.astro or a @font-face in global.css.
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          '"Noto Sans"',
          'sans-serif',
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
        mono: [
          '"JetBrains Mono"',
          '"Fira Code"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          '"Liberation Mono"',
          '"Courier New"',
          'monospace',
        ],
      },

      // Custom colour tokens that map to the CSS variables defined in global.css.
      // Using these in JSX/TSX/Astro classes gives you semantic naming AND
      // automatic dark-mode switching without per-component dark: prefixes.
      colors: {
        bg: {
          DEFAULT: 'var(--color-bg)',
          subtle: 'var(--color-bg-subtle)',
        },
        surface: 'var(--color-surface)',
        border: 'var(--color-border)',
        fg: {
          DEFAULT: 'var(--color-fg)',
          muted: 'var(--color-fg-muted)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          hover: 'var(--color-accent-hover)',
        },
      },

      // Animation — subtle fade-in used by page transitions / reveals.
      keyframes: {
        'fade-in': {
          '0%':   { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease forwards',
      },

      // Typography scale tweaks (used with @tailwindcss/typography if added)
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body':         theme('colors.slate[700]'),
            '--tw-prose-headings':     theme('colors.slate[900]'),
            '--tw-prose-links':        theme('colors.indigo[600]'),
            '--tw-prose-code':         theme('colors.indigo[700]'),
            '--tw-prose-invert-body':  theme('colors.slate[300]'),
            '--tw-prose-invert-headings': theme('colors.slate[50]'),
            '--tw-prose-invert-links': theme('colors.indigo[400]'),
            '--tw-prose-invert-code':  theme('colors.indigo[300]'),
          },
        },
      }),
    },
  },

  // ---------------------------------------------------------------------------
  // Plugins — add official Tailwind plugins here as the project grows.
  // ---------------------------------------------------------------------------
  plugins: [
    // @tailwindcss/typography — provides `prose` classes used in blog posts.
    require('@tailwindcss/typography'),
    // require('@tailwindcss/forms'),
    // require('@tailwindcss/aspect-ratio'),
  ],
};
