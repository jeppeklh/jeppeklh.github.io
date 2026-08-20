# Agent Instructions

## Project goal

Build a restrained personal website for an experienced software engineer.

Project documentation lives under `docs/`. Keep `AGENTS.md` at the repo root for tool discovery.

Read `README.md` for project status and `docs/PORTFOLIO_BRIEF.md` before making visual or structural changes.

## Engineering principles

- Prefer simple solutions.
- Minimize dependencies.
- Prefer native HTML and CSS over JavaScript.
- Do not add a dependency for functionality that can reasonably be implemented locally.
- Do not add animation libraries.
- Do not add UI component libraries.
- Keep client-side JavaScript minimal.
- Preserve semantic HTML and accessibility.
- Optimize for static rendering.

## Design constraints

Do not introduce:

- gradients
- glassmorphism
- card-heavy layouts
- scroll animations
- parallax
- custom cursors
- oversized hero sections
- skill badges
- technology logo grids
- bento layouts
- decorative dashboards

If the design feels too plain, do not automatically add decoration.

The restraint is intentional.

## Code quality

- Use TypeScript where applicable.
- Components should have clear, narrow responsibilities.
- Avoid premature abstractions.
- Avoid generic component systems unless repeated use justifies them.
- Keep CSS readable and local.
- Prefer CSS custom properties for design tokens.
- Keep content separate from presentation where practical.

## Before completing a task

Check:

- responsive layout
- keyboard navigation
- focus states
- reduced motion
- contrast
- mobile typography
- no unnecessary JavaScript
- no visual regressions
