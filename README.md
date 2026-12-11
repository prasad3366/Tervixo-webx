# Tervixo Webx — Next.js + Three.js site

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Stack
- **Next.js 15 (App Router)**, React 19, TypeScript
- **Three.js** via `@react-three/fiber` + `@react-three/drei` — the 3D extruded X mark in the hero
- **GSAP + ScrollTrigger** — all scroll animations
- **Lenis** — smooth scrolling
- Fonts: Playfair Display + Manrope (`next/font`)

## Where things live
| File | What |
|---|---|
| `lib/data.ts` | All copy: services, steps, pricing, contact details |
| `app/globals.css` | Design tokens (top of file) and all styles |
| `components/HeroScene.tsx` | Three.js scene: mark assembly, mouse tilt, scroll turn, particles |
| `components/Animations.tsx` | Every GSAP/ScrollTrigger effect (split-word headings, count-ups, stacking cards, pinned gallery, parallax) |
| `components/Preloader.tsx` | Brand intro (letters → thread → curtains), once per session |
| `components/Sections.tsx` | Static sections: story, services, process, why, founding, footer |
| `components/Work.tsx` | Horizontal lookbook + lightbox |
| `components/Pricing.tsx`, `Contact.tsx` | Currency toggle, WhatsApp inquiry form |

Animation hooks you can reuse in markup: `data-split` (masked word reveal), `data-reveal="0.1"` (fade-up with delay), `data-count="48"` (count-up), `data-parallax="0.2"`.

All motion is disabled for users with `prefers-reduced-motion`.
