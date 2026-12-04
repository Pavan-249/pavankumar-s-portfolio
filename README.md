# Pavankumar Suresh Portfolio

Built with [Astro](https://astro.build). Dark theme, grid hero, typewriter effect, keyboard shortcuts.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:4321

## Build for production

```bash
npm run build
npm run preview
```

## Deploy to Vercel (one command)

```bash
npx vercel
```

Or drag the `dist/` folder to [vercel.com/new](https://vercel.com/new).

## Adding a Blog Post

Create `src/content/blog/your-post-slug.md`:

```markdown
---
title: "Your Post Title"
date: 2026-06-01
description: "One sentence for SEO."
tags: ["tag1", "tag2"]
---

Your content here. Markdown and code blocks fully supported.
```

The post shows up automatically on the blog listing and homepage.

## Customizing

| What                  | Where                                |
|-----------------------|--------------------------------------|
| Accent color          | `--accent` in `src/styles/global.css` |
| Your name / bio       | `src/pages/index.astro` hero section  |
| Social links          | `src/pages/index.astro` footer        |
| Resume PDF            | Drop `resume.pdf` in `public/`        |
| Site URL (for SEO)    | `site` field in `astro.config.mjs`    |
| GitHub project links  | `href` on each `.pcard` in index      |

## Keyboard shortcuts

Press while on any page:
- `w` scroll to work
- `p` scroll to projects
- `b` go to blog
- `h` scroll to top
