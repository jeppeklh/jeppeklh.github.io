# Implementation Plan

## Current status

- Documentation structure is in place.
- Project philosophy, architecture direction, content model, design constraints, and acceptance criteria are defined.
- The Astro application scaffold is in place.
- Base routes, layout, global styles, and static build configuration exist.

## Phase 1: Scaffold the site

Goal: create the minimal Astro app foundation.

Deliverables:

- `package.json`
- `astro.config.*`
- `tsconfig.json`
- `src/pages/`
- `src/components/`
- `src/styles/`
- `public/`

Constraints:

- Keep dependencies minimal.
- Do not add UI libraries or animation libraries.
- Default to static output.

Status: complete.

## Phase 2: Establish content foundations

Goal: separate content from presentation before building pages.

Deliverables:

- typed site identity data
- project content collection with MDX support
- experience data source
- one or two representative sample project entries

Checks:

- project schema matches `docs/CONTENT_MODEL.md`
- project descriptions lead with purpose and responsibility, not stack

Status: complete.

## Phase 3: Build the global layout and styles

Goal: lock in the visual system before page-level polish.

Deliverables:

- global CSS variables for color, spacing, widths, type scale, and rules
- base layout shell
- header/footer only if they improve clarity
- typography and spacing tuned for mobile and desktop

Checks:

- no oversized hero
- no card-heavy default layout
- no unnecessary browser JavaScript

Status: complete.

## Phase 4: Build the homepage

Goal: make the homepage the strongest page in the site.

Required sections:

- intro
- selected work
- experience
- about or principles
- elsewhere/contact links

Checks:

- meaningful information appears immediately on load
- selected work is presented editorially, not as SaaS cards
- technology names stay secondary to problem and responsibility

Status: complete.

## Phase 5: Build project detail pages

Goal: support concise engineering retrospectives for the strongest work.

Deliverables:

- `/work/[slug]` route
- project metadata block
- long-form MDX rendering
- support for optional imagery and code blocks

Checks:

- detail pages read like engineering case studies, not marketing pages
- only projects that benefit from detail pages get them

Status: not used in the current single-page version.

## Phase 6: Build the about page and optional resume asset

Goal: complete the small information architecture without expanding scope.

Deliverables:

- integrated about content on `/`
- optional separate resume surface only if it adds real value

Checks:

- content remains concise
- no filler sections added just to occupy space

Status: complete.

## Phase 7: Review and harden

Goal: verify the implementation against the written standards.

Review against:

- `docs/ACCEPTANCE_CRITERIA.md`
- `docs/PORTFOLIO_BRIEF.md`
- `AGENTS.md`

Checklist:

- responsive at 320px, 375px, 768px, 1024px, and 1440px+
- visible focus states
- correct heading hierarchy
- sufficient contrast
- reduced motion respected
- no horizontal scrolling
- no unnecessary client-side JavaScript
- no visual regression toward gradients, dashboards, or card grids

Status: complete.
