// =============================================================================
// src/middleware.ts
//
// Explicit Astro middleware entry point.
//
// WHY THIS FILE EXISTS:
//   @keystatic/astro auto-injects its own middleware via Astro's integration
//   hooks. On Astro 4.16.x, the Vite virtual module (astro-internal:middleware)
//   that combines user + integration middleware fails to resolve the `sequence`
//   export because it's evaluated before the `astro:middleware` virtual module
//   is fully initialised.
//
//   By declaring our own src/middleware.ts, Astro delegates middleware
//   composition to us directly — which resolves the module in the correct order
//   and lets the Keystatic routes work correctly alongside our own middleware.
// =============================================================================

import { defineMiddleware, sequence } from "astro:middleware";

/**
 * Security headers middleware.
 * Adds best-practice HTTP headers to every response.
 */
const securityHeaders = defineMiddleware(async (_ctx, next) => {
  const response = await next();

  // Only add headers to HTML responses (not to API routes or assets)
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("text/html")) {
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("X-Frame-Options", "SAMEORIGIN");
    response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  }

  return response;
});

/**
 * onRequest — the single exported middleware handler.
 *
 * Keystatic's middleware is injected by @keystatic/astro and runs
 * automatically before this chain to handle /keystatic/* and
 * /api/keystatic/* routes. This `sequence()` call chains our own
 * middlewares on top of that.
 */
export const onRequest = sequence(
  securityHeaders,
);
