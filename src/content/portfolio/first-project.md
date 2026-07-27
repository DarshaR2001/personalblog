---
# =============================================================================
# src/content/portfolio/first-project.md
#
# Placeholder portfolio entry — demonstrates all supported frontmatter fields.
# =============================================================================

title: "Personal Hub — This Very Site"
description: "A high-performance personal website and blog built with Astro, Tailwind CSS v3, TypeScript, and MDX. Zero JavaScript by default, full content-collection validation, and accessible dark-mode theming."
pubDate: "2024-07-01"
projectUrl: "https://github.com/yourusername/personal-hub"
thumbnail: "/images/portfolio/personal-hub-thumb.webp"
tags: ["Astro", "TypeScript", "Tailwind CSS", "MDX", "Open Source"]
featured: true
---

## Overview

**Personal Hub** is the project behind this very site. The goal was to create a fast,
maintainable personal platform with:

- **Zero JS by default** — Astro's island architecture means the page ships as pure HTML
  unless a component explicitly opts into interactivity.
- **Type-safe content** — every blog post and portfolio entry is validated at build time
  against a Zod schema, so broken frontmatter is a CI error, not a runtime surprise.
- **Accessible theming** — a FOUC-free dark/light toggle driven by `localStorage` and
  the OS `prefers-color-scheme` media query.

## Tech Stack

| Layer        | Technology                  |
| ------------ | --------------------------- |
| Framework    | Astro 4                     |
| Styling      | Tailwind CSS v3             |
| Language     | TypeScript                  |
| Content      | MDX + Astro Content Collections |
| Validation   | Zod                         |
| Fonts        | Inter (Google Fonts)        |

## Highlights

- Custom `AudioPlayer` and `VideoPlayer` components embedded in MDX posts.
- Newsletter signup via ConvertKit with progressive-enhancement AJAX.
- Contact form submitted to Formspree — no backend required.
- Fully responsive and accessible — WCAG 2.1 AA target.

## Lessons Learned

Astro's content-collection API is surprisingly ergonomic once you understand that
`getCollection` is the single source of truth for all markdown data. Pairing it with
Zod makes the DX feel much closer to a typed database than a plain folder of files.
