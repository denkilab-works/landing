# DenkiLab Landing

Landing page for DenkiLab, built with **Next.js 15** (App Router), **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
  [locale]/          # Locale-based routing (en, it, fr)
    layout.tsx       # Root layout (fonts, theme, header/footer)
    page.tsx         # Home page (all landing sections)
    blog/
      page.tsx       # Blog listing
      [slug]/page.tsx # Blog post detail
components/
  hero.tsx           # Hero section with animated floating elements
  services.tsx       # Services grid (8 cards)
  about.tsx          # About section
  portfolio.tsx      # Portfolio with tabs (Web, Mobile, Design)
  blog-preview.tsx   # Latest 3 blog posts
  testimonials.tsx   # Client testimonials
  cta.tsx            # Call-to-action banner
  contact.tsx        # Contact form + world map
  header.tsx         # Responsive nav with mobile hamburger menu
  footer.tsx         # Footer with links and socials
  theme-provider.tsx # Dark theme wrapper
  ui/                # shadcn/ui components (only the ones actually used)
i18n/
  config.ts          # Locale list (en, it, fr)
  routing.ts         # next-intl routing config
  request.ts         # Server-side locale resolution
  navigation.ts      # Locale-aware Link, useRouter, etc.
  messages/          # Translation JSON files (en.json, it.json, fr.json)
lib/
  blog.tsx           # MDX blog post loading and parsing
  utils.tsx          # cn() helper + GradientTitle component
posts/
  en/ it/ fr/        # MDX blog posts per locale
```

## Key Commands

| Command         | What it does              |
| --------------- | ------------------------- |
| `npm run dev`   | Start dev server          |
| `npm run build` | Production build          |
| `npm run start` | Serve production build    |
| `npm run lint`  | Run ESLint                |

## i18n (Internationalization)

Supported locales: `en`, `it`, `fr`. Default: `en`.

- Routes are prefixed with locale: `/en/blog`, `/it/blog`, etc.
- Translations live in `i18n/messages/*.json`.
- Use `useTranslations("namespace")` in client components.
- Middleware in `middleware.ts` handles locale detection and redirects.

## Blog

Posts are `.mdx` files in `posts/{locale}/`. Each file needs frontmatter:

```yaml
---
title: "Post Title"
date: "2025-01-15"
category: "Development"
excerpt: "Short description"
image: "/some-image.avif"
author: "Author Name"
readingTime: 5
tags: ["tag1", "tag2"]
---
```

## Adding a New Page Section

1. Create `components/my-section.tsx` with `"use client"` directive
2. Use `useTranslations()` for text, `framer-motion` for animations
3. Import and add it to `app/[locale]/page.tsx`
4. Add translation keys to all 3 JSON files in `i18n/messages/`

## Tech Stack

- **Next.js 15** - React framework (App Router)
- **TypeScript** - Type safety
- **Tailwind CSS 3** - Utility-first styling
- **Framer Motion** - Animations
- **next-intl** - i18n routing and translations
- **shadcn/ui + Radix** - Accessible UI primitives
- **next-mdx-remote** - MDX blog support
- **next-themes** - Dark mode

## Deployment

Works on any platform that supports Next.js: **Vercel**, **Netlify**, **Docker**, etc.

For static export, add `output: 'export'` to `next.config.mjs` (note: this disables i18n middleware routing).
