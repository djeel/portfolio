<div align="center">

# portfolio

**Le travail, présenté comme il le mérite.**

Portfolio personnel de djeel, développeur créatif orienté produit, basé en France. En ligne sur [djeel.org](https://djeel.org). Entièrement statique, fait main, aucune bibliothèque UI.

![Next.js](https://img.shields.io/badge/Next.js-App%20Router%20SSG-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-7C3AED?style=flat-square)
![GSAP](https://img.shields.io/badge/GSAP-animations-7C3AED?style=flat-square)
![Lenis](https://img.shields.io/badge/Lenis-scroll%20fluide-7C3AED?style=flat-square)

[Pourquoi portfolio](#pourquoi-portfolio) · [Ce que ça fait](#ce-que-ça-fait) · [Installation](#installation) · [Comment ça marche](#comment-ça-marche) · [Configuration](#configuration) · [Limites connues](#limites-connues)

[English](README.md) · **Français**

</div>

---

## Pourquoi portfolio

Un portfolio est une preuve de goût. Celui-ci la fait par la retenue : études de cas éditoriales, la typographie qui porte tout (Syne en display, JetBrains Mono pour les labels code), et le motion en amélioration progressive, jamais une obligation.

## Ce que ça fait

- **Études de cas éditoriales** : une page par projet sur `/work/[slug]`, générée statiquement.
- **Liste de travaux sélectionnés** avec aperçus au survol sur la home (Hero + SelectedWork + Approach).
- **Thème clair / sombre** sans flash au chargement : script inline anti-FOUC plus `localStorage`.
- **Scroll fluide** via la boucle RAF Lenis, **révélation GSAP en stagger** sur le hero, safe côté race conditions.
- **Pages about et contact**, nav fixe avec détection de scroll et toggle de thème.
- **Build entièrement statique** : aucun runtime serveur requis.

## Installation

```bash
npm install
npm run dev     # next dev --turbopack, http://localhost:3000
npm run build
npm start
npm run lint
```

## Comment ça marche

```
src/lib/projects.ts (données projets) > src/app (layout, home, about, contact, work/[slug])
  > src/components (Nav, Hero, SelectedWork, Approach, Footer, ThemeToggle, LenisProvider)
  > HTML statique (generateStaticParams pour chaque route dynamique)
```

Décisions de design, assumées :

- **Pas de Tailwind** : contrôle total via custom properties CSS et CSS Modules (`src/app/globals.css` tient les design tokens).
- **Pas de bibliothèque UI** : chaque composant est fait main.
- **SSG uniquement** : aucun serveur au runtime.
- **Import GSAP dynamique** : SSR-safe, évite le bundle bloat, animations en pure amélioration progressive.
- Qualités d'image épinglées dans `next.config.ts` : 85 pour les covers parallax, 75 pour les aperçus.

## Configuration

Aucune variable d'environnement. Le contenu vit dans `src/lib/projects.ts`, les design tokens dans `src/app/globals.css`, l'i18n dans `src/i18n`. Les assets de déploiement sont dans `deploy/`, le site se déploie sur Vercel.

## Limites connues

- Statique par design : un nouveau projet veut dire éditer `projects.ts` et rebuilder.
- Les animations exigent JavaScript, le contenu non.
