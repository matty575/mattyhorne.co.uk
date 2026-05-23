# mattyhorne.co.uk

Personal site and build-in-public blog for Matty Horne — IT Manager, founder of [Brumalia Studios](https://brumaliastudios.co.uk).

## Stack

- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4
- **Content:** MDX (blog posts in `src/content/blog/`)
- **Hosting:** Vercel
- **Domain:** mattyhorne.co.uk (Hostinger DNS)

## Design

Warm, rich, deep — inspired by the Roman festival of Brumalia (winter solstice). Deep midnight blues, ember golds, warm cream. Cormorant Garamond for headings, DM Sans for body.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Writing a new post

Create `src/content/blog/your-slug.mdx`:

```mdx
---
title: "Your Post Title"
date: 2025-06-01
excerpt: "One or two sentences describing the post."
tags: ["ai-agents", "building-in-public"]
---

Your content here...
```

Push to `main` → Vercel deploys automatically.

## Deployment

Push to `main` branch. Vercel auto-deploys. Domain configured at `mattyhorne.co.uk`.
