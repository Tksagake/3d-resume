# Malcolm Sikolia — Personal Portfolio

A scroll-led 3D portfolio exploring the intersections of **music, technology, education and entrepreneurship**.

The site presents Malcolm Sikolia as a multidisciplinary professional. Its content is organised around the work and ideas behind Vivace Music Consultancy, Nzumari and SemaDesk.

## Run locally

    cd web
    npm ci
    npm run dev

The development server runs at http://localhost:5173.

## Build and checks

    npm run typecheck
    npm run lint
    npm run build
    npm run preview

## Project structure

- web/src/App.tsx — page composition, hero, personal note and contact section.
- web/src/ui/Resume.tsx — the professional story and its five connecting threads.
- web/src/data/works.ts — project gallery content.
- web/src/ui/Works.tsx — horizontal, scroll-driven project gallery.
- web/src/scene/Scene.tsx — procedural Three.js scene and scroll-responsive camera.
- web/src/portfolio.css — portfolio-specific visual system.
- web/src/styles.css — original layout and gallery foundations.

## 3D direction

The current scene is an original abstract sculpture generated in code. It deliberately does not reuse the original portfolio author's character, Blender source, environment map, logos or personal imagery. A custom character or authored 3D environment can be introduced later.

## Content direction

- **Music:** education, practice and artist empowerment.
- **Vivace:** music consultancy and education.
- **Nzumari:** a composer-focused product ecosystem.
- **Technology:** software and platform development, including SemaDesk.
- **Personal:** an optional identity note is included as a review draft and should not be treated as final until approved.

## Licensing

This repository began as a fork of [dayinji/sen-3d-resume](https://github.com/dayinji/sen-3d-resume). The upstream source-code licence and attribution are retained in LICENSE and NOTICE. The upstream author's personal assets have been removed from this branch. Check third-party asset licences before adding or redistributing new assets.
