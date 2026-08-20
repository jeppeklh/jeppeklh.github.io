# Software Developer Portfolio --- Creative & Implementation Brief

## Portfolio philosophy

This site should present an experienced software developer through
restraint, clarity, and evidence.

The goal is not to impress through interface effects. The goal is to
create the impression that the person behind the site has taste,
judgment, confidence, and professional depth.

The website itself should feel almost invisible. It should not compete
with the work.

> **The work is the impressive part. The interface exists to make it
> easy to understand.**

The site should feel closer to a senior engineer's personal homepage,
technical notebook, or small independent studio than a traditional
"developer portfolio."

It should communicate:

-   this person builds real software
-   this person understands tradeoffs
-   this person has worked in serious environments
-   this person has opinions, but does not perform expertise
-   this person cares about details
-   this person knows when to stop designing

The overall tone should be **quiet, precise, self-assured, technical,
and tasteful**.

It should never feel like someone trying to prove they know frontend
development.

------------------------------------------------------------------------

## Core design principles

### 1. Restraint over spectacle

No feature should exist solely because it looks impressive.

Avoid animation-heavy sections, oversized hero treatments, decorative
effects, elaborate transitions, 3D graphics, gradients, floating
elements, cursor effects, or visual gimmicks.

Any interaction should feel functional or incidental.

### 2. Information density over marketing

The site should contain concrete information: names of projects, what
they do, what role I played, where I worked, what I care about
technically, and what problems I have solved.

Specificity is more persuasive than adjectives.

### 3. Confidence without self-promotion

Avoid language like:

-   passionate developer
-   crafting digital experiences
-   innovative solutions
-   pixel-perfect interfaces
-   turning ideas into reality

Prefer factual and understated language, for example:

> Software engineer working across product development, backend systems,
> and infrastructure.

Or:

> I build software that needs to remain understandable as it grows.

### 4. Engineering maturity over technology branding

Do not build the site around frameworks.

React, TypeScript, Go, PostgreSQL, Kubernetes, etc. can appear where
relevant, but they should not become identity markers.

The site should communicate engineering thinking rather than tool
familiarity.

### 5. Typography and spacing are the visual identity

Most of the site's quality should come from:

-   typography
-   hierarchy
-   whitespace
-   proportion
-   alignment
-   rhythm
-   careful responsive behavior

Not decoration.

------------------------------------------------------------------------

# Information architecture

Keep the site extremely small.

``` text
/
├── Home
├── Work / Project Detail
├── About
└── Resume (optional)
```

Potential route structure:

``` text
/
├── index
├── work/[project]
├── about
└── cv.pdf
```

You do **not** need `/services`, `/skills`, `/certifications`,
`/testimonials`, `/blog`, or `/contact` unless there is genuinely enough
content to justify them.

Contact information can simply live on the homepage and About page.

------------------------------------------------------------------------

# Homepage

The homepage should contain roughly five sections:

``` text
Intro
Selected Work
Experience
About / Principles
Elsewhere
```

No giant hero. No full-screen introduction.

The first screen should already contain meaningful information.

## 1. Intro

Keep it very simple.

``` text
Your Name

software engineer

I build [type of software / area of expertise].
Currently [role / company / focus].
```

Or:

``` text
Your Name

Software engineer working across product development,
backend systems and infrastructure.

Currently building ______ at ______.
Based in Copenhagen.
```

The exact writing can come later.

The intro should answer:

-   Who are you?
-   What do you do?
-   What kind of problems do you work on?
-   Optionally: what are you doing now?

Nothing else.

## 2. Selected Work

This should be the heart of the homepage.

Do not use a traditional card grid. Prefer something editorial or
index-like.

For example:

``` text
Selected work

01    Project Name                         2026
      Short, factual explanation of the project.

      Your responsibility or why it mattered.

      View project →

02    Project Name                         2025
      Short description.

03    Project Name                         2024
      Short description.
```

Or even more minimal:

``` text
projects

2026  helios
      internal deployment platform for managing
      ephemeral environments across engineering teams.

2025  atlas
      multi-tenant scheduling system for healthcare providers.

2024  relay
      tooling for inspecting and replaying failed background jobs.
```

Three to five pieces of work is enough.

Do not include everything you have ever built. Selection itself
communicates taste.

### What qualifies as a project

A project does not necessarily mean a side project with a GitHub
repository.

Professional work should absolutely appear.

Things worth showing include:

-   systems you designed
-   products you helped build
-   internal tooling
-   architecture migrations
-   infrastructure
-   developer tooling
-   performance work
-   APIs
-   major frontend applications
-   open-source projects
-   technically interesting side projects

The question is not "Is this visually impressive?"

The question is:

> Does this reveal something meaningful about how I work?

### Project description philosophy

Each project description should communicate **purpose before
technology**.

Bad:

> Built using React, Next.js, Tailwind, Prisma and PostgreSQL.

Better:

> Internal deployment platform that lets engineers create isolated
> preview environments from pull requests.

Technology can appear later as metadata:

``` text
TypeScript · PostgreSQL · Kubernetes
```

But it should not be the story.

------------------------------------------------------------------------

# Project detail pages

Only the strongest projects need detail pages.

Do not force every project into a case study.

A detail page should read like a concise engineering retrospective
rather than a Behance project.

Suggested metadata:

``` text
Project Name

Company / context
Year
Role
Team
Responsibilities
```

Possible sections:

``` text
Overview

Problem

Constraints

Approach

Key decisions

Implementation

Outcome

Reflection
```

Not every section has to exist for every project. The page should tell
the story naturally.

## Overview

Two or three paragraphs maximum.

Explain:

-   what the thing is
-   who it was for
-   why it existed
-   what your responsibility was

Example:

> The support team was manually reconciling several thousand payment
> records every month across three systems. I designed and implemented
> an internal reconciliation application that consolidated the workflow
> into a single interface.

## Problem

Describe the actual problem.

Not:

> We needed a better dashboard.

But:

> Transaction state existed across three services with slightly
> different representations, making it difficult for support staff to
> determine whether a payment had actually failed or was simply delayed.

## Constraints

This is one of the strongest signals of experience.

Real engineering happens under constraints.

Examples:

``` text
Existing legacy API
No downtime migration
Small engineering team
Strict response-time requirements
Sensitive customer data
Existing authentication infrastructure
Old browser support
Deadline tied to external launch
Incomplete domain model
```

Showing constraints makes decisions understandable.

## Decisions

This is where the portfolio becomes genuinely interesting.

Explain decisions such as:

-   architecture
-   data model
-   state management
-   API design
-   deployment strategy
-   caching
-   observability
-   security
-   migration strategy
-   component boundaries
-   developer experience

Especially explain **why**.

A senior engineer is rarely distinguished by knowing a technique. They
are distinguished by knowing when to use it.

## Outcome

Use numbers when real numbers exist.

For example:

``` text
deployment time: 14 min → 4 min
API p95 latency: 840 ms → 210 ms
manual workflow: 11 steps → 4
support workload reduced by ~8 hours/week
used by 120 internal users
```

If you don't have metrics, don't invent them.

A qualitative outcome is perfectly acceptable.

## Reflection

This is optional but powerful.

Use a short section such as:

``` text
What I'd change
```

or:

``` text
In retrospect
```

Example:

> I originally introduced a small event abstraction between the modules.
> It solved the immediate coupling problem, but the additional
> indirection wasn't justified by the eventual size of the system. I
> would keep the dependency explicit today.

This communicates substantially more experience than pretending every
technical decision was perfect.

------------------------------------------------------------------------

# Experience

After work, show professional history.

Keep it compact.

``` text
Experience

2024 — now     Senior Software Engineer
               Company Name · Copenhagen

2022 — 2024    Software Engineer
               Company Name · Copenhagen

2020 — 2022    Developer
               Company Name · Copenhagen
```

Optionally add one line beneath important roles:

``` text
2024 — now     Senior Software Engineer
               Company Name · Copenhagen

               Platform architecture, internal developer
               tooling and backend services.
```

Do not reproduce the entire CV.

------------------------------------------------------------------------

# About

The homepage can contain a very short About section. `/about` can
contain the fuller version.

The homepage version might be:

``` text
About

I'm a software engineer interested in systems that remain
easy to understand as they grow.

I care about clear abstractions, predictable software,
good developer tooling and products that respect the
people using them.
```

The About page can expand into:

-   engineering philosophy
-   areas of interest
-   career background
-   a little personality
-   what you're currently exploring

It should still be concise.

------------------------------------------------------------------------

# Technical interests

Instead of a "Skills" section with dozens of badges, use something like:

``` text
I tend to work around

application architecture
distributed systems
developer tooling
platform engineering
backend systems
product engineering
```

Or discuss these naturally in prose.

If tools need to be listed:

``` text
I currently work mostly with TypeScript, Go,
PostgreSQL, Docker and Kubernetes.
```

That's enough.

No proficiency percentages. No logo wall.

------------------------------------------------------------------------

# Elsewhere / Contact

Keep it extremely simple.

``` text
Elsewhere

GitHub
LinkedIn
Email
```

Possibly include location:

``` text
Copenhagen, Denmark
```

No contact form unless it serves a real purpose. An email link is
cleaner.

------------------------------------------------------------------------

# Navigation

For example:

``` text
Your Name                     Work   About   GitHub
```

Or:

``` text
yourname.dev                  work   about   contact
```

The navigation should be small and persistent without dominating the
layout.

On mobile it should remain simple.

Avoid a hamburger menu if there are only three links.

------------------------------------------------------------------------

# Visual direction

The site should have a strong editorial character.

Think:

**Swiss / modernist graphic design**

meets

**technical documentation**

meets

**personal engineering homepage**

Not:

**SaaS landing page**

and not:

**creative agency portfolio**

------------------------------------------------------------------------

# Layout

Use a strong grid.

For example:

``` text
max-width: 1100–1250px
page padding: generous
body text width: 600–720px
```

Desktop content can use two-column relationships occasionally:

``` text
YEAR        CONTENT
ROLE        DESCRIPTION
NUMBER      PROJECT
```

This gives the site structure without introducing cards.

Whitespace should separate conceptual groups.

------------------------------------------------------------------------

# Typography

Typography should do most of the visual work.

Use one excellent sans-serif, perhaps with monospace for metadata.

Potential primary direction:

-   Instrument Sans
-   Inter
-   Geist
-   IBM Plex Sans
-   Neue Haas-style grotesk

Optional monospace:

-   IBM Plex Mono
-   Geist Mono
-   Berkeley Mono-like style

Use monospace sparingly.

Good uses:

``` text
2026
github ↗
01
status
metadata
```

Not entire paragraphs.

## Type hierarchy

Approximately:

``` text
Name / main heading       48–72px desktop
Section heading           14–18px
Body                      16–19px
Metadata                  13–15px
Project title             22–30px
```

Avoid enormous typography simply because modern websites often use it.

The name does not need to occupy half the viewport.

------------------------------------------------------------------------

# Color

Use almost no color.

Something like:

``` text
background: warm off-white
text: near-black
secondary text: muted gray
border: subtle gray
accent: one restrained color
```

Potential palette:

``` text
#F4F3EF
#161616
#73736F
#D8D7D1
```

Then perhaps one muted accent, or stay completely monochrome.

Dark mode is optional. Do not include it merely because portfolios
traditionally have one.

------------------------------------------------------------------------

# Borders

Borders can be effective here.

Use simple horizontal rules to establish rhythm:

``` text
────────────────────────────
Selected work
────────────────────────────
```

Project rows can have subtle separators.

This will likely work better than cards.

------------------------------------------------------------------------

# Corners

Avoid turning everything into rounded rectangles.

Buttons, cards, panels, tags, badges and containers do not all need
`border-radius`.

Most content should simply exist directly on the page.

If a component genuinely needs a container, use restrained corners.

------------------------------------------------------------------------

# Images

Project imagery should be optional.

Do not create giant browser mockups just to fill space.

If imagery genuinely helps explain the project, show it.

Good examples:

-   product screenshot
-   architecture diagram
-   command-line screenshot
-   workflow
-   system visualization
-   before/after comparison

Otherwise text is enough.

A technically strong project does not need a fake MacBook mockup.

------------------------------------------------------------------------

# Animation

Almost none.

Allowed:

``` text
link underline transition
slight opacity change
subtle image hover
small navigation transition
very restrained page transition
```

Avoid:

``` text
scroll reveal libraries
text splitting
parallax
scroll-jacking
custom cursor
mousemove effects
animated blobs
large entrance sequences
```

The site should remain equally good with every animation removed.

------------------------------------------------------------------------

# Interaction philosophy

Every interaction should answer:

> Does this make navigation, comprehension, or feedback better?

If not, remove it.

Hover states should feel considered.

Keyboard navigation should work beautifully.

Focus states should be visible.

Links should clearly be links.

The site should be accessible without looking like an accessibility
demo.

------------------------------------------------------------------------

# Responsive behavior

Mobile should not feel like the desktop design collapsed.

The hierarchy should remain intentional.

Project rows might change from:

``` text
01     Project                         2026
       Description
```

to:

``` text
01 · 2026

Project

Description
```

Spacing should reduce gracefully.

Typography should scale modestly.

Navigation should remain visible if possible.

------------------------------------------------------------------------

# Performance philosophy

The implementation should match the design philosophy.

This should be a very fast site.

Targets:

``` text
Minimal JavaScript
Minimal dependencies
No heavy animation libraries
Optimized images
Semantic HTML
Static rendering where possible
Excellent Lighthouse performance
```

The source itself should feel like something an experienced engineer
built.

Avoid installing five packages to implement things CSS already handles.

------------------------------------------------------------------------

# Accessibility

Treat accessibility as engineering quality rather than an optional
feature.

Include:

-   semantic headings
-   logical document order
-   proper link labels
-   keyboard navigation
-   visible focus state
-   sufficient contrast
-   reduced-motion handling
-   alt text where images convey information
-   sensible responsive type
-   no interaction dependent exclusively on hover

------------------------------------------------------------------------

# Personality

The site should not be sterile.

Personality should appear through small choices.

For example:

-   terse project descriptions
-   an unusual but tasteful typeface
-   a small monospace detail
-   slightly opinionated About copy
-   subtle terminal-inspired language
-   interesting selection styling
-   a tiny footer easter egg

One or two distinctive ideas are much stronger than twenty.

The Øverli reference is useful here: character without turning character
into a feature.

------------------------------------------------------------------------

# Writing style

Copy should be:

-   short
-   specific
-   plain
-   technical when appropriate
-   confident

Avoid corporate marketing language.

Avoid artificial humility too.

Write like someone explaining their work to another competent engineer.

------------------------------------------------------------------------

# Content priority

When deciding what deserves prominence, use this order:

``` text
1. What I have built
2. What I was responsible for
3. Why it was difficult
4. What decisions I made
5. What happened as a result
6. Technologies involved
```

Not:

``` text
1. Technology
2. Technology
3. Technology
4. Screenshot
5. Description
```

------------------------------------------------------------------------

# Explicit anti-patterns for the implementation agent

Do **not** introduce:

-   animated hero copy
-   typing animations
-   custom mouse cursor
-   glowing gradients
-   glassmorphism
-   excessive blur
-   floating shapes
-   3D scenes
-   skill progress bars
-   technology logo walls
-   testimonial sections
-   unnecessary CTA buttons
-   huge pill-shaped buttons
-   excessive badges
-   excessive cards
-   fake analytics
-   GitHub contribution graph as decoration
-   giant portrait hero
-   scroll snapping
-   parallax
-   arbitrary scroll animations
-   "bento grid" simply because it is fashionable
-   decorative dashboards
-   excessive rounded corners
-   mock browser windows everywhere

Most importantly:

> **Do not attempt to make the design more exciting when simplicity
> appears too plain.**

The plainness is intentional.

------------------------------------------------------------------------

# What "finished" should feel like

When someone opens the site, the first impression should not be:

> Wow, cool website.

Ideally it is:

> This person seems good.

Then after thirty seconds:

> They have done substantial work.

And after reading a project:

> They understand engineering decisions, not just implementation.

That distinction is the design goal.

------------------------------------------------------------------------

# Implementation directive

> Build a restrained personal website for an experienced software
> engineer. It should feel closer to a senior engineer's personal
> homepage or technical studio than a traditional developer portfolio.
>
> Use typography, spacing, alignment and information hierarchy as the
> primary design tools. Avoid visual spectacle, excessive animation,
> card-heavy layouts, gradients, technology-logo sections, skill meters
> and conventional portfolio clichés.
>
> The homepage should contain a concise introduction, selected work,
> professional experience, a short engineering philosophy/about section,
> and links to GitHub, LinkedIn and email.
>
> Projects should be presented editorially rather than as marketing
> cards. Their descriptions should emphasize the problem, responsibility
> and purpose rather than the technology stack.
>
> Strong projects can have detail pages covering context, problem,
> constraints, decisions, implementation, outcome and reflection.
>
> Use a neutral palette, excellent typography, generous whitespace,
> subtle rules/borders and minimal interaction. Motion should be nearly
> imperceptible and only used when it improves feedback.
>
> Optimize aggressively for readability, accessibility, responsiveness
> and performance.
>
> The website should communicate maturity through restraint. If a design
> decision exists only to demonstrate frontend skill, remove it.
>
> The final result should feel quiet, deliberate, technically credible
> and self-assured.

## North star

> **Make it look like the portfolio of someone who no longer needs a
> portfolio.**
