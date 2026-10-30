# JENVOX Internals LLP — Interactive 3D Website

An interactive 3D web experience for **JENVOX Internals LLP** and the **ZENTRA** product ecosystem, built with React, TypeScript, Tailwind CSS v4, Framer Motion, and Three.js (`@react-three/fiber` + `@react-three/drei`).

## Highlights

- **Continuous Scroll Storytelling + 1:1 DOM-Tracked 3D Stage**: All sections (`01 Home` → `02 About` → `03 Solutions` → `04 Brands` → `05 ZENTRA` → `Blog` → `06 Contact`) flow seamlessly in one vertical scroll journey with scroll-spy navigation and a floating `01–06` chapter dock.
- **Interactive Real-Time 3D Sculptures**:
  - **Home**: Layered 3-piece 3D JENVOX emblem (`#ff6b00` + `#223242` + `#0b131b`) with orbital ring, click pulse, drag-to-rotate, and Fresnel planetary horizon.
  - **About**: Cascading 3D glass planes and an inline procedural 3D mountain peak with summit light beam.
  - **Solutions**: Asymmetrical dark-navy & orange crystal cube cluster reactive to solution card hover.
  - **Brands & ZENTRA**: Isometric stacked porcelain ecosystem slabs and a 2-piece sculpted 3D ZENTRA `Z` emblem surrounded by color-coded product beacons (`ORBIT`, `FORGE`, `CANVAS`, `FLOW`, `WORKS`).
  - **Contact**: Custom GLSL undulating 3D particle dot-wave terrain with cursor ripple interaction.

## Development

```bash
npm install
npm run dev
```

## Production Build & Lint

```bash
npm run build
npm run lint
```
