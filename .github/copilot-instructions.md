# Copilot Instructions

## Stack

- **React 18** with **TypeScript** (strict mode)
- **Vite 8** for bundling and dev server
- **CSS Modules** for component-scoped styles
- **DM Serif Display** + **DM Sans** (Google Fonts) for typography

## Build & Dev Commands

```bash
npm run dev        # Start dev server (http://localhost:5173)
npm run build      # tsc -b && vite build
npm run preview    # Preview production build
npm run lint       # ESLint
```

## Project Structure

```
src/
  styles/
    tokens.css        # All design tokens — single source of truth for CSS vars
  data/               # Typed content (projects, skills, stats, designSystems)
  components/         # Reusable UI primitives — each has index.tsx + .module.css
    Button/           # variant: 'primary' | 'ghost'
    DsCard/
    MetricItem/
    Navbar/
    SectionTag/
    SkillRow/
    StatItem/
    WorkCard/
  sections/           # Full-page sections composed from components
    Hero/ About/ Work/ DesignSystems/ Contact/ Footer/
  hooks/
    useFadeUp.ts      # IntersectionObserver-based scroll animation
  App.tsx             # Composes Navbar + sections
  index.css           # Imports tokens.css, reset, base styles
```

## Key Conventions

- **Design tokens first**: All colors, spacing, typography, and transitions live in `src/styles/tokens.css` as CSS custom properties. Never hardcode values — always use a token.
- **Content is data**: All portfolio text (projects, skills, stats) lives in `src/data/` as typed TypeScript exports. Components receive this as props and never hardcode copy.
- **CSS Modules**: Every component has its own `.module.css`. Global utility classes (`fade-up`, `visible`) are defined in `index.css` only.
- **`useFadeUp` hook**: Apply scroll-triggered fade-in by calling `const ref = useFadeUp<HTMLDivElement>()` and adding `ref={ref}` + `className="fade-up"` to the element.
- **Component folder structure**: `ComponentName/index.tsx` + `ComponentName/ComponentName.module.css`. No barrel `index.ts` files — import directly from the folder.
- **Named exports only**: All components and data use named exports (no default exports except `App`).

## Design Tokens Reference

Colors: `--color-cream`, `--color-ink`, `--color-ink-mid`, `--color-ink-light`, `--color-accent` (#C4622D), `--color-border`  
Typography: `--font-serif` (DM Serif Display), `--font-sans` (DM Sans)  
Spacing: `--space-1` (4px) through `--space-10` (100px) on a base-8 scale  
Layout: `--section-padding-x: 48px`, `--section-padding-y: 100px`

