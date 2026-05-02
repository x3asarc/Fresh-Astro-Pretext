# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

---

## Appartement Oachkatzl (`artifacts/oachkatzl`)

Astro SSG vacation rental site for Appartement Oachkatzl, Grossvolderberg, Tirol, Austria.

### Tech Stack
- **Framework**: Astro 5 (static SSG)
- **Styling**: Tailwind CSS + custom design tokens (forest green, gold, offwhite)
- **Typography**: Playfair Display (serif) + Inter (sans)
- **Content**: Astro Content Collections (`src/content/localGuide/` — 15 .md entries)
- **i18n**: Custom `src/lib/i18n.ts` — 5 locales: DE (default), EN, FR, CS, IT

### Locales & Routing
- DE: `/` (default, no prefix)
- EN/FR/CS/IT: `/[locale]/` prefix
- `localePath(locale, path)` — generates correct prefixed path
- `t(locale, key)` — translates i18n key
- `localizedEntry(data, locale)` — returns localized `title`/`description` from frontmatter

### Local Guide Content
- 15 entries in `src/content/localGuide/*.md`
- Categories: `village`, `attraction`, `activity`, `dining`, `transportation`
- Each entry has: title, description, category, coordinates, distanceFromApartment, urlPath, **image** (Unsplash), title_en/fr/cs/it, description_en/fr/cs/it, aeoSnapshot, insiderTip, website?, openingHours?
- **Routing by category**:
  - village/dining/transportation → `/local-guide/[slug]/`
  - attraction → `/local-guide/attractions/[slug]/`
  - activity → `/local-guide/activities/[slug]/`
  - Locale pages: `/[locale]/local-guide/[slug]/`, `/[locale]/local-guide/attractions/[slug]/`, `/[locale]/local-guide/activities/[slug]/`

### Pages
- `/` — Main homepage (DE)
- `/[locale]/` — Localized homepage
- `/local-guide/` — Guide index (DE)
- `/[locale]/local-guide/` — Localized guide index
- `/local-guide/[slug]/` — Guide detail: village/dining/transportation (DE)
- `/local-guide/attractions/[slug]/` — Attraction detail (DE)
- `/local-guide/activities/[slug]/` — Activity detail (DE)
- `/[locale]/local-guide/[slug]/` — Localized village/dining/transportation detail
- `/[locale]/local-guide/attractions/[slug]/` — Localized attraction detail
- `/[locale]/local-guide/activities/[slug]/` — Localized activity detail
- `/galerie/` — Photo gallery (DE)
- `/impressum/` — Austrian legal notice (DE) + `/[locale]/impressum/`
- `/datenschutz/` — GDPR privacy policy (DE) + `/[locale]/datenschutz/`
- `404.astro` — Custom branded 404 page

### i18n Keys (all 5 locales)
All keys in `src/i18n/{de,en,fr,cs,it}.json`. Key namespaces:
`nav.*`, `hero.*`, `experience.*`, `stats.*`, `amenities.*`, `gallery.*`, `reviews.*`, `location.*`, `guide.*`, `booking.*`, `faq.*`, `contact.*`, `footer.*`, `breadcrumb.*`, `impressum.*`, `privacy.*`, `404.*`

### Design Tokens (Tailwind)
- `forest` = #1C2B1E (dark green)
- `gold` = #C9A84C
- `stone` = #8C9E87
- `offwhite` = #F5F0E8

### Known Issues
- API server workflow fails (EADDRINUSE) — not critical for frontend (frontend is static SSG)
