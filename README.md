# NEXORA — Cyberpunk Portfolio

A desktop-first portfolio concept with a dark cyberpunk visual system, cyan lighting, animated starfield, custom cursor, magnetic interactions, scroll reveals, and responsive fallback.

## Structure
- `index.html` — page structure and content
- `css/styles.css` — visual system, layout, responsive rules, keyframes
- `js/scene.js` — canvas starfield background
- `js/animations.js` — GSAP + ScrollTrigger motion
- `js/main.js` — preloader, cursor, parallax, navigation

## Run
Open `index.html` in a modern browser, or use VS Code Live Server.

GSAP and fonts are loaded from CDNs, so an internet connection is needed for those enhancements. The page has a basic CSS/JS fallback if GSAP is unavailable.

## Customize before publishing
1. Replace demo identity, copy, email, and coordinates in `index.html`.
2. Replace the three demo project cards with real project screenshots and links.
3. Add your real social links and contact method.
4. For a production launch, self-host fonts and animation libraries if required.

## Notes
The project is desktop-first as requested, with a responsive mobile fallback. Motion respects `prefers-reduced-motion`.
