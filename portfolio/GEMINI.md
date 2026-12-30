# Portfolio Engineering & Design Rules (carlosguzmanr.com)

## Stack & Deployment Context
- React + Vite + TypeScript + Tailwind CSS (deployed as a static site on Cloudflare Pages).
- Multi-page architecture: Home, Projects, Project Detail (descriptions, galleries, video demos), and About (mini-blog).
- Maintain clean static-build compatibility and fast Core Web Vitals.

## Engineering & Clean Code Standards (Non-Negotiable)
- **No God components:** Keep page components focused on layout and composition. Separate data, business logic, and complex animation configs from JSX.
- **Balanced modularity (avoid over-granulation):**
  - Extract logic into custom hooks (`src/hooks/`) or pure helpers (`src/utils/`) when it is reused across components or isolates non-trivial state/calculations.
  - Create reusable UI primitives (`src/components/ui/`) for shared patterns (buttons, cards, badges, section wrappers, media frames).
  - Do NOT create single-use micro-components or unnecessary wrapper layers that hurt readability.
- **TypeScript discipline:** Use strict, explicit interfaces/types for data models and component props. Avoid `any` and silent type assertions.
- **Dependency hygiene:** Never install a new npm package without first proposing it, explaining why existing packages or native CSS/React cannot handle the job cleanly, and noting its bundle-size impact. Flag redundant dependencies (e.g., overlapping carousel or icon libraries) for consolidation.

## UI/UX & CSS Architecture
- **Preserve brand identity:** Keep the existing core color palette, typography choices, and visual personality. Refine and elevate them—do not replace them with generic templates.
- **Typography roles:** Use `font-sans` (`Plus Jakarta Sans` + system sans fallback) as the default for all body copy, UI chrome, cards, navigation, and `.markdown` content, with `font-bebas` (`Bebas Neue`) for display headings/section titles. Reserve `font-caviardreams` (`Caviar Dreams`) strictly for short Hero/editorial accents.
- **Aesthetic north star (Google Visitor Experience style):**
  - Thoughtful editorial hierarchy with generous whitespace and intentional pairing of headings, body copy, and visuals.
  - Smooth tonal section transitions where background surfaces flow naturally into the next section rather than using harsh, disconnected dividers.
  - Fluid, mobile-first responsiveness tested mentally across mobile (375px), tablet (768px), laptop (1280px), and ultrawide (1536px+) viewports—no overflow, clipped text, or awkward alignment.
- **Hybrid Tailwind + `global.css`:**
  - Centralize the expanded color palette (surface shades, muted tones, borders, accent tints/hover states) as semantic CSS tokens/variables in `global.css` so Tailwind utilities can reference them cleanly.
  - Use Tailwind utilities for layout and spacing; reserve custom CSS classes in `global.css` for genuinely repeated multi-property component patterns or complex styling (e.g., section gradient fades, typography presets). Avoid bloated `@apply` chains.

## Motion & Performance Standards
- **Smooth, intentional animations:** Animate GPU-composited properties (`transform`, `opacity`) rather than layout-triggering properties (`width`, `height`, `top`, `left`). Fix animation timing, viewport triggers (`once: true` where appropriate), and route-transition conflicts instead of layering workarounds. Respect `prefers-reduced-motion`.
- **Media & bundle optimization:** Eliminate heavy unoptimized media bundled directly in code. Enforce modern image formats (WebP/AVIF), explicit aspect ratios or dimensions (zero CLS), `loading="lazy"` below the fold, facade/deferred loading for video demos, and route-level code splitting (`React.lazy`).

## Negative Constraints & Verification Gate
- Do NOT rewrite working architecture or delete existing copy/projects unless explicitly approved for the current phase.
- Keep edits scoped strictly to the files needed for the approved phase.
- Before reporting any implementation task complete, run `npx tsc --noEmit` and `npm run build` and fix any errors introduced.