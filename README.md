# 🌐 Personal Hub
> A high-performance, modern personal website, portfolio, and blog built with **Astro v4**, **Tailwind CSS**, **TypeScript**, and **Keystatic CMS**.
[![Astro](https://img.shields.io/badge/Astro-4.x-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Keystatic CMS](https://img.shields.io/badge/Keystatic_CMS-5.2-111827?style=for-the-badge&logo=react&logoColor=61DAFB)](https://keystatic.com/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18.14.1-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
---
## 📋 Table of Contents
- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Directory Structure](#-directory-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Development Server](#development-server)
- [Keystatic CMS Integration](#-keystatic-cms-integration)
- [Available Scripts](#-available-scripts)
- [Configuration](#-configuration)
- [Deployment](#-deployment)
- [License](#-license)
---
## 🚀 Overview
**Personal Hub** is an all-in-one personal platform designed for developers, creators, and writers. It seamlessly integrates a technical blog, project portfolio, interactive rich media elements, and an intuitive Git-backed Content Management System (CMS). 
Using Astro's **hybrid SSR rendering engine**, pages load blazingly fast as pre-rendered HTML while serving interactive CMS administration routes on demand.
---
## ✨ Key Features
- ⚡ **Astro 4 Hybrid Architecture**: Lightning-fast static site generation (SSG) with Node.js SSR capabilities for dynamic CMS features.
- 📝 **Git-backed Keystatic CMS**: Integrated visual rich-text CMS dashboard mounted at `/keystatic`—manage posts and projects locally during development or sync via GitHub API in production.
- 📚 **Type-Safe Content Collections**: Blog posts (`.mdx`) and portfolio projects (`.md`) validated at build-time using **Zod** schemas.
- 🎨 **Responsive Design & Dynamic Themes**: Full Tailwind CSS integration featuring custom dark/light theme toggling with system preference auto-detection and `localStorage` persistence.
- 🎧 **Custom Audio & Video Players**: Custom interactive audio essay player (`AudioPlayer.astro`) and video container (`VideoPlayer.astro`) with modern UI controls.
- 🔊 **Name Pronunciation Widget**: Interactive audio widget (`PronunciationWidget.astro`) allowing visitors to listen to correct name pronunciation.
- 📬 **Newsletter & Contact Form Integrations**: Pre-configured support for **ConvertKit** newsletter subscriptions and **Formspree** contact form submissions.
- 🔍 **SEO & Open Graph Ready**: Built-in metadata, Twitter Cards, canonical link management (`SeoHead.astro`), and automated sitemap support.
- 🔒 **Security Headers Middleware**: Built-in Astro middleware ensuring response security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).
---
## 🛠️ Tech Stack
| Category | Technology | Description |
| :--- | :--- | :--- |
| **Framework** | [Astro v4](https://astro.build/) | Web framework for content-driven websites |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | Type-safe JavaScript |
| **Styling** | [Tailwind CSS v3](https://tailwindcss.com/) | Utility-first CSS framework |
| **Typography** | [@tailwindcss/typography](https://tailwindcss.com/docs/typography-plugin) | Beautiful prose styling for markdown |
| **CMS** | [Keystatic](https://keystatic.com/) | Local & GitHub-backed content editor |
| **UI Library** | [React 19](https://react.dev/) | Utilized for Keystatic admin interface components |
| **Content** | [MDX](https://mdxjs.com/) | Component-driven markdown authoring |
| **Adapter** | [@astrojs/node](https://docs.astro.build/en/guides/integrations-guide/node/) | Node.js adapter for hybrid SSR execution |
| **Code Highlighting**| [Shiki](https://shiki.style/) | Syntax highlighter (GitHub Dark theme) |
---
## 📁 Directory Structure
```text
personal-hub/
├── public/                 # Static assets (images, audio files, icons)
│   ├── audio/              # Audio essay MP3 files
│   └── images/             # Blog & portfolio thumbnails
├── src/
│   ├── components/         # Reusable Astro UI components
│   │   ├── AudioPlayer.astro         # Interactive audio essay player
│   │   ├── Footer.astro              # Site footer navigation & copyright
│   │   ├── Navbar.astro              # Navigation bar with active route highlighting
│   │   ├── NewsletterForm.astro      # ConvertKit newsletter subscription form
│   │   ├── PronunciationWidget.astro # Audio widget for name pronunciation
│   │   ├── SeoHead.astro             # Dynamic meta tags & Open Graph header
│   │   ├── ThemeToggle.astro         # Dark/Light theme switcher toggle
│   │   └── VideoPlayer.astro         # Responsive video player
│   ├── content/            # Type-safe content collections
│   │   ├── blog/           # MDX blog posts & audio essays
│   │   ├── portfolio/      # Markdown project case-studies
│   │   └── config.ts       # Zod validation schemas for collections
│   ├── layouts/            # Base page layout wrappers
│   ├── pages/              # Astro routing pages
│   │   ├── blog/           # Blog index & post dynamic routes
│   │   ├── portfolio/      # Portfolio index & project dynamic routes
│   │   ├── about.astro     # About page & personal bio
│   │   ├── admin.astro     # Keystatic admin entry route
│   │   ├── contact.astro   # Contact form page
│   │   └── index.astro     # Homepage
│   ├── styles/             # Global CSS & Tailwind imports
│   ├── middleware.ts       # Astro security & HTTP headers middleware
│   └── env.d.ts            # Environment type declarations
├── astro.config.mjs        # Astro configuration & integrations
├── keystatic.config.ts     # Keystatic CMS collection definitions & storage rules
├── tailwind.config.mjs     # Tailwind CSS theme customization & plugins
├── tsconfig.json           # TypeScript configuration
├── package.json            # Project dependencies and npm scripts
└── .env.example            # Environment variables template
```
---
## ⚙️ Getting Started
### Prerequisites
Ensure you have the following installed on your machine:
- **Node.js**: `>=18.14.1`
- **npm**: `>=9.0.0`
### Installation
1. **Clone the repository**:
   ```bash
   git clone https://github.com/DarshaR2001/personalblog.git
   cd personal-hub
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
### Environment Variables
Copy `.env.example` to create a local `.env` file:
```bash
cp .env.example .env
```
Configure your environment settings in `.env`:
```env
# Production domain URL
VITE_SITE_URL=https://yourdomain.com
# ConvertKit Form ID (Optional)
VITE_CONVERTKIT_FORM_ID=your_convertkit_form_id
# Formspree Form ID (Optional)
VITE_FORMSPREE_ID=your_formspree_id
# Analytics (Optional)
VITE_PLAUSIBLE_DOMAIN=yourdomain.com
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```
### Development Server
Start the local development server:
```bash
npm run dev
```
Open `http://localhost:4321` in your browser to view your site.
---
## 📰 Keystatic CMS Integration
**Personal Hub** includes a built-in content editor powered by Keystatic CMS.
- **Local Mode (Development)**: Reads and writes content files directly to disk under `src/content/`.
- **GitHub Mode (Production)**: Commits updates directly to your GitHub repository using OAuth.
### Accessing the CMS Dashboard
When running the development server (`npm run dev`), navigate to:
```text
http://localhost:4321/keystatic
```
or click the admin route at `http://localhost:4321/admin`.
From the admin dashboard, you can:
- Create, edit, and publish **Blog Posts** (supporting title, summary, publication date, topic tags, audio track link, and rich text body).
- Manage **Portfolio Projects** (supporting project title, pitch, launch date, demo/repo links, thumbnail upload, and case study documentation).
---
## 📜 Available Scripts
In the project directory, you can run:
| Command | Action |
| :--- | :--- |
| `npm run dev` | Launches the local dev server at `http://localhost:4321` |
| `npm run build` | Builds the production bundle to `./dist/` |
| `npm run preview` | Runs local preview server for testing production build |
| `npm run check` | Runs Astro diagnostic check (`astro check`) for type safety |
| `npm run lint` | Runs ESLint to check for code format & syntax errors |
| `npm run format` | Formats all files across the project with Prettier |
---
## 🔧 Configuration
- **Astro Config** (`astro.config.mjs`): Update `site` URL, integrational plugins, markdown Shiki themes, and Node.js SSR adapter settings.
- **Keystatic Config** (`keystatic.config.ts`): Update your GitHub owner (`owner`) and repository name (`name`) for production storage syncing.
- **Tailwind Config** (`tailwind.config.mjs`): Customize color palettes, typography styling, breakpoints, and animations.
---
## 📦 Deployment
### Node.js Server Deployment
Since the site uses `output: 'hybrid'` with the Node adapter in standalone mode:
1. Build the production application:
   ```bash
   npm run build
   ```
2. Start the Node server:
   ```bash
   node ./dist/server/entry.mjs
   ```
### Host Integrations
The repository is pre-configured for seamless single-click deployment on platforms like:
- **Vercel** / **Netlify** / **Render** / **Railway** / **Cloudflare**
Simply connect your GitHub repository and set the build command to `npm run build`.
---
## 📄 License
This project is licensed under the [MIT License](LICENSE).
