/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

/**
 * src/env.d.ts
 *
 * Astro environment type references.
 *
 * This file is required by Astro to:
 *  1. Provide types for the Astro global (Astro.props, Astro.url, etc.).
 *  2. Provide types for import.meta.env variables.
 *  3. Load generated types for Content Collections (.astro/types.d.ts).
 *
 * Add your own custom environment variable types below.
 */

// ---------------------------------------------------------------------------
// Custom environment variable types
// Declare any variables you put in your .env file here so TypeScript knows
// their shape. Prefix with VITE_ to expose them in client-side code.
// ---------------------------------------------------------------------------
interface ImportMetaEnv {
  // Public variables (accessible in browser code via import.meta.env.*)
  readonly VITE_SITE_URL?: string;

  // Server-only variables (never sent to the browser)
  // readonly SOME_SECRET_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// ---------------------------------------------------------------------------
// Global window augmentations (matching what SeoHead / ThemeToggle inject)
// ---------------------------------------------------------------------------
interface Window {
  /** Injected by the FOUC-prevention script in SeoHead.astro. */
  __setTheme?: (theme: 'dark' | 'light') => void;
}
