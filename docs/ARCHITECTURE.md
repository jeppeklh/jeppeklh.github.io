# Architecture

## Stack

- Astro
- TypeScript
- MDX
- Plain CSS
- Static output

No client framework runtime unless a specific interaction justifies it.

## Routes

/

Do not add more top-level routes unless content volume justifies them.

## Content

Keep content separate from presentation.

Use:

- a typed site identity object for homepage basics
- a project content collection for selected work on the homepage
- a typed experience collection or data module for work history

Each project contains:

- title
- slug
- year
- summary
- context
- role
- company (optional)
- team (optional)
- responsibilities
- technologies
- featured
- status (optional)
- externalUrl (optional)
- githubUrl (optional)

`technologies` is metadata, not the main story.

Project content is currently used to drive selected work on the homepage.

Each experience entry contains:

- company
- role
- location
- start
- end
- summary

## Components

Keep the component tree small.

Suggested components:

- SiteHeader
- SiteFooter
- PageContainer
- ProjectList
- ProjectRow
- ExperienceList
- ExperienceRow
- Prose
- ProjectMeta

Do not create components solely to wrap one HTML element.

## JavaScript

The default amount of browser JavaScript should be zero.

Only introduce client-side JavaScript when required for a meaningful interaction.

## Styling

Use CSS custom properties for:

- typography
- spacing
- colors
- content widths
- borders
- breakpoints

Avoid utility-class sprawl and avoid a large design-system abstraction.

Prefer layout structure, type hierarchy, and subtle rules over containers and decorative treatments.
