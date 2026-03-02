# Rayan Al‑Otaibi — Portfolio

A modern, responsive portfolio website built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS 4**.

## Quick start

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project structure

```
app/
  page.tsx              → Home (hero, highlights, selected work, "now" section)
  about/page.tsx        → Bio, approach, timeline, skills
  work/page.tsx         → All project cards
  projects/[slug]/      → Individual case study pages
  playground/page.tsx   → Experiments & side projects
  contact/page.tsx      → Contact form + links
  not-found.tsx         → Custom 404

components/             → Reusable UI (navbar, footer, cards, badges, etc.)

data/                   → Content as TypeScript objects (easy to edit)
  projects.ts           → Case study data
  playground.ts         → Playground items
  timeline.ts           → Education & experience timeline
  skills.ts             → Skills matrix
  site.ts               → Site‑wide config (name, links, meta)
```

## Customizing content

All content lives in `data/*.ts` files. Look for `// CUSTOMIZE` comments throughout the codebase for things you should update:

- **Personal info & links** → `data/site.ts`
- **Projects / case studies** → `data/projects.ts`
- **Playground items** → `data/playground.ts`
- **Timeline entries** → `data/timeline.ts`
- **Skills** → `data/skills.ts`
- **Bio & copy** → `app/about/page.tsx`, `app/page.tsx`

### Adding images

Place project thumbnails and case study images in `public/images/projects/`. Reference them in `data/projects.ts` like `/images/projects/your-image.jpg`.

Place your portrait photo in `public/images/` and update the `<Image>` tag in `app/about/page.tsx`.

Place your OG image (1200×630) at `public/og-image.png` and your CV at `public/rayan-alotaibi-cv.pdf`.

## Features

- **Dark mode** with system preference detection and manual toggle
- **Responsive design** — looks great from mobile to ultrawide
- **Accessible** — semantic HTML, focus-visible styles, ARIA labels, keyboard nav
- **SEO ready** — meta tags, Open Graph, Twitter cards, sitemap-ready
- **Fast** — static generation, optimized fonts, minimal JS
- **Smooth scrolling** for anchor links
- **Contact form** with client-side validation (wire up your backend)

## Build & deploy

```bash
# Production build
npm run build

# Preview the production build locally
npm start
```

### Deploy to Vercel (recommended)

1. Push this repo to GitHub.
2. Import it on [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js — no configuration needed.
4. Your site is live.

### Deploy to other platforms

The `npm run build` command outputs a static-ready build in `.next/`. Any platform that supports Node.js or static exports can host it. For a fully static export, add `output: 'export'` to `next.config.ts`.

## Tech stack

| Layer       | Technology                |
| ----------- | ------------------------- |
| Framework   | Next.js 16 (App Router)   |
| UI          | React 19, TypeScript      |
| Styling     | Tailwind CSS 4            |
| Fonts       | Inter (via next/font)     |
| Deployment  | Vercel (or any Node host) |

## License

MIT — feel free to use this as a starting point for your own portfolio.
