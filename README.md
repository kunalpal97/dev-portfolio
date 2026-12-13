# Kunal Pal — Developer Portfolio

Personal portfolio and technical blog built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Features

- **System-Aware Light/Dark Theme** — Automatic OS theme detection with manual System / Light / Dark switcher (`next-themes`).
- **Projects Showcase** — Compact 2×2 project grid with tech stack icons and a "Show all projects" toggle (`src/data/projects.ts`).
- **Interactive Experience Timeline** — Expandable role highlights ("See more / Show less") and technology tags.
- **Technical Blog (`/blog`)** — Statically generated articles (`src/data/blogs.ts`), starting with *Why Do We Need Docker?*.
- **Contact Form** — Server-side email delivery via Resend (`/api/contact`).
- **SEO & AI Discovery** — Open Graph / Twitter metadata, Schema.org JSON-LD (`Person`), dynamic `sitemap.xml` & `robots.txt`, and `/llms.txt`.
- **Interactive UI Touches** — Hover-reactive background grid, typewriter hero, GitHub contribution calendar, and a cursor-following `oneko` cat.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lucide & React Icons
- **Services & Infra:** Resend, Docker (multi-stage standalone build)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create a `.env.local` file for contact form delivery and canonical SEO URLs:

```env
RESEND_API_KEY=your_resend_api_key
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Docker

```bash
docker build -t kunal-portfolio .
docker run -p 3000:3000 -e RESEND_API_KEY=your_resend_api_key kunal-portfolio
```
