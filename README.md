<div align="center">

# portfolio

**The work, presented like it matters.**

Personal portfolio of djeel, a product-minded creative developer based in France. Live at [djeel.org](https://djeel.org). Fully static, hand-crafted, no UI library.

![Next.js](https://img.shields.io/badge/Next.js-App%20Router%20SSG-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-7C3AED?style=flat-square)
![GSAP](https://img.shields.io/badge/GSAP-animations-7C3AED?style=flat-square)
![Lenis](https://img.shields.io/badge/Lenis-smooth%20scroll-7C3AED?style=flat-square)

[Why portfolio](#why-portfolio) · [What it does](#what-it-does) · [Install](#install) · [How it works](#how-it-works) · [Configuration](#configuration) · [Known limits](#known-limits)

**English** · [Français](README.fr.md)

</div>

---

## Why portfolio

A portfolio is a proof of taste. This one makes its point with restraint: editorial case studies, typography doing the heavy lifting (Syne for display, JetBrains Mono for code labels), and motion as progressive enhancement, never a requirement.

## What it does

- **Editorial case studies**: one page per project at `/work/[slug]`, statically generated.
- **Selected work list** with hover previews on the homepage (Hero + SelectedWork + Approach).
- **Light / dark theme** with zero flash on load: anti-FOUC inline script plus `localStorage`.
- **Smooth scroll** via Lenis RAF loop, **GSAP stagger reveal** on the hero, race-condition safe.
- **About and contact** pages, fixed nav with scroll detection and theme toggle.
- **Fully static build**: no server-side runtime required.

## Install

```bash
npm install
npm run dev     # next dev --turbopack, http://localhost:3000
npm run build
npm start
npm run lint
```

## How it works

```
src/lib/projects.ts (project data) > src/app (layout, home, about, contact, work/[slug])
  > src/components (Nav, Hero, SelectedWork, Approach, Footer, ThemeToggle, LenisProvider)
  > static HTML (generateStaticParams for every dynamic route)
```

Design decisions, on purpose:

- **No Tailwind**: full control via CSS custom properties and CSS Modules (`src/app/globals.css` holds the design tokens).
- **No UI library**: every component is hand-crafted.
- **SSG only**: no server at runtime.
- **Dynamic GSAP import**: SSR-safe, avoids bundle bloat, animations are purely progressive enhancement.
- Image qualities pinned in `next.config.ts`: 85 for parallax covers, 75 for previews.

## Configuration

No environment variables. Content lives in `src/lib/projects.ts`, design tokens in `src/app/globals.css`, i18n in `src/i18n`. Deployment assets sit in `deploy/`, the site deploys on Vercel.

## Known limits

- Static by design: new projects mean editing `projects.ts` and rebuilding.
- Animations need JavaScript, content does not.
