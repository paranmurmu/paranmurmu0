# AGENTS.md

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

A personal portfolio website for Paran Murmu (Actor, Artist, Entrepreneur, Influencer). Built with TanStack Start and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| UI Components | Radix UI + custom components |
| Content | Content Collections (type-safe markdown) |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── content/
│   ├── blog/          # Blog posts (markdown with frontmatter)
│   ├── education/     # Education entries
│   ├── jobs/          # Work experience entries
│   └── projects/      # Project entries
├── public/
│   ├── headshot-on-white.jpg  # Profile photo used in hero + portfolio grid
│   └── favicon.ico
├── src/
│   ├── components/ui/ # Radix UI primitives (Badge, Card, etc.)
│   ├── lib/utils.ts   # cn() class helper
│   ├── routes/
│   │   ├── __root.tsx      # HTML shell, page title metadata
│   │   ├── index.tsx       # Main portfolio page (hero, about, portfolio, social, contact)
│   │   ├── resume.tsx      # Resume page with AI assistant
│   │   ├── projects.tsx    # Projects page
│   │   ├── contact.tsx     # Contact page
│   │   └── blog/$slug.tsx  # Blog post detail
│   ├── router.tsx     # TanStack Router setup
│   └── styles.css     # Tailwind imports + CSS variables
├── content-collections.ts  # Zod schemas for content types
├── netlify.toml            # Build/deploy config
└── vite.config.ts          # Vite + TanStack Start + Tailwind plugins
```

## Key Concepts

### File-Based Routing
Routes map to files in `src/routes/`. The `index.tsx` is the homepage portfolio. `api.*.ts` files become server API endpoints.

### Portfolio Page Structure (`src/routes/index.tsx`)
Single-page layout with anchor-linked sections: Hero → About → Portfolio → Social → Contact. No server data fetching — fully static render.

### Content Collections
Markdown files in `content/` are typed via `content-collections.ts` schemas and imported as `allBlogs`, `allJobs`, etc.

## Conventions

- Components: PascalCase
- Utilities/hooks: camelCase
- Routes: kebab-case filenames
- `cn()` for conditional Tailwind class merging
- Strict TypeScript with `@/` alias for `src/`
- `rel="noreferrer"` on all `target="_blank"` links

## Environment Variables

For AI features: `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`, or `OLLAMA_BASE_URL`.
