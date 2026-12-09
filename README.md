# DEVA — The Portfolio of Keshav Kumar

The portfolio of **DEVA** (Keshav Kumar), independent creative developer and
systems engineer, live at [z3ngenz.github.io](https://z3ngenz.github.io).
The design is deliberately clean: one quiet navigation bar, very large
Archivo typography, generous space, hairline rules, and a single
signal-orange accent used sparingly. Inside: a case-study project archive
and **THE LAB**, six working interactive experiments (particles, live GLSL,
a 3D object laboratory, typography distortion, cursor physics, generative
art).

Design direction and tokens live in [DESIGN.md](./DESIGN.md).

## Stack

- **Next.js 16** (App Router) + **TypeScript** + **React 19**
- **Three.js / React Three Fiber** — the Lab object laboratory (custom GLSL vertex/fragment
  shaders), particle atmosphere, lab object scene
- **GSAP + ScrollTrigger** — scroll reveals
- **Framer Motion** — menu overlay, page transitions, magnetic buttons
- **Tailwind CSS 4** — utility styling on top of the design tokens
- **Lenis** — smooth scrolling (disabled for reduced-motion users)
- **Lucide** — icons

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start          # serves the production build
```

Checks:

```bash
npx tsc --noEmit   # type check
npm run lint       # ESLint
npm run build      # production build (also type-checks)
```

## Structure

```
src/
  app/            routes: / /projects /experiments /about /contact
                  + layout, template (route transitions), sitemap, robots
  components/     navigation, hero, projects, github, transitions, footer
  scenes/         LabObjectScene (the Lab 3D object laboratory)
  experiments/    the six standalone lab experiments
  data/           centralized, typed project data
  hooks/          reduced-motion / pointer hooks
  types/          shared types
```

## Accessibility & performance commitments

- `prefers-reduced-motion` disables smooth scroll and reveals, and
  freezes the 3D scene.
- WebGL scenes are lazy-loaded (`next/dynamic`, no SSR) and wrapped in an
  error boundary with a designed static fallback.
- Magnetic effects only activate on fine pointers; navigation is fully
  keyboard and touch operable.
- Rendering quality is device-aware (capped DPR, fewer particles on mobile).

## Deployment

The site is deployed as a static export to GitHub Pages
(`STATIC_EXPORT=1 npm run build`, output in `out/`). Any Node host also
works (`npm run build && npm start`), and the same source runs as a
systemd service on the author's workstation for preview.

Update `metadataBase` in `src/app/layout.tsx` (and the URLs in
`src/app/sitemap.ts` / `robots.ts`) to the production domain before launch.
