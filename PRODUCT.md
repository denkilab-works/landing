# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Founders, product owners and small companies who need software built (a mobile app, a web app, a backend, firmware, a game) and want to talk directly with the people who write it. They arrive evaluating whether a 3-person studio can deliver fast and well, usually comparing it with bigger agencies or freelancers.

## Product Purpose
DenkiLab is a small software studio (3 developers) that designs and builds digital products end to end: Flutter mobile apps, web apps (React, Next.js, Angular), backends (Rust, Python, Go, Node.js), cloud-native infrastructure (Docker, Kubernetes), embedded C firmware, data/AI integrations and indie games in Godot. The site's success is a visitor sending a project through the contact form or writing on email/Telegram.

## Positioning
No management layer: the client talks to the developers who write the code, and delivery is measured in weeks, not months. The name joins the Japanese word for electricity (Denki) with Lab: energy and experimentation.

## Operating Context
Offices in Nice and Milano. Contact via the site form, info@denkilab.com, and two Telegram handles. Content is published in three locales (en, it, fr) via next-intl; blog posts and portfolio case studies are MDX files on disk.

## Capabilities and Constraints
- Next.js 16 App Router, Tailwind 3, Server Components by default; only Header, ContactForm and Reveal ship client JS. Performance is a standing priority (no framer-motion, compositor-only animation).
- Every visible string lives in `i18n/messages/{en,it,fr}.json`; copy changes must land in all three.
- Light copy edits are allowed if facts stay the same (confirmed 2026-12-05).
- No 3D effects on mobile (user requirement, 2026-12-05).

## Brand Commitments
- Name "DenkiLab" and the logo `public/denkilab-logo.webp`: a test tube with a lightning bolt and yellow liquid.
- Yellow/amber is the brand colour carried by the logo.

## Evidence on Hand
- Portfolio: Zyme (fitness/food app, screenshots in `public/zyme/`), Horde Beasts (Godot game, `public/horde-beasts/`).
- Blog posts in `posts/{en,it,fr}`.
- Partner: Braintex.
- No real testimonials: the Testimonials section stays unmounted. Never invent clients, quotes or metrics.

## Product Principles
1. Show the work, don't claim it: real projects and real stack beat adjectives.
2. Directness: every page leads to a human conversation in one step.
3. Speed is part of the brand, so the site itself must be fast.
