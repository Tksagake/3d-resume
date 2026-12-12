# CLAUDE.md

Project notes for AI coding assistants working in this repository.

This is Malcolm Sikolia's scroll-led 3D personal portfolio, built with React, TypeScript, React Three Fiber, Three.js and Framer Motion.

## Structure

- web/ — front-end application. Run npm commands from this directory.
- tutor/ — inherited upstream tutorials; review before exposing or expanding them.
- LICENSE / NOTICE — upstream licensing and attribution. Keep these intact.

The upstream author's character model, Blender source, HDR environment, portfolio images and work covers have been removed from this branch. Do not reintroduce those assets.

## Commands

    cd web
    npm ci
    npm run dev
    npm run typecheck
    npm run lint
    npm run build
    npm run preview

## Architecture

- src/main.tsx imports the base styles and portfolio.css.
- src/App.tsx composes the fixed Three.js Canvas and the scrollable page.
- src/scene/Scene.tsx creates the abstract 3D sculpture procedurally and moves the camera in response to page scroll.
- src/ui/Resume.tsx contains the five narrative threads.
- src/data/works.ts contains the project-gallery content.
- src/ui/Works.tsx renders the pinned horizontal gallery and project detail overlays.
- src/portfolio.css owns Malcolm's visual system and responsive overrides.

## Content accuracy

Use only confirmed details. The public identity is **Malcolm Sikolia — Multidisciplinary Professional**. Do not add the surname Wanjala to public-facing copy. Vivace's public title is **Founder & Director**, not CEO.

Keep the distinction clear:
- Vivace Music Consultancy is the umbrella organisation.
- Nzumari Suite is its composer-focused product ecosystem.
- SemaDesk is a separate software product in development.

Do not invent client lists, awards, user counts, revenue, qualifications, employment history or project outcomes. Keep work-in-progress language explicit where a product is not yet launched.

The optional personal identity note in App.tsx is a review draft. Do not publish, remove or rewrite it without the user's direction.

## 3D direction

The current sculpture is a temporary original procedural scene, not a likeness. If a custom character is commissioned or created, keep its assets original or appropriately licensed. The camera should remain scroll-responsive and the page must remain usable on touch devices and reduced-motion setups.
