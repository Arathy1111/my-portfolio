# Copilot Instructions

## Stack

- **React 18** with **TypeScript** (strict mode)
- **Vite** for bundling and dev server
- **CSS Modules** or **Tailwind CSS** for styling (update this once decided)
- **React Router** for client-side routing (if multi-page)

## Build, Dev & Test Commands

```bash
npm run dev        # Start dev server (Vite)
npm run build      # Production build
npm run preview    # Preview production build locally
npm run lint       # ESLint
npm run type-check # tsc --noEmit
npm test           # Run all tests (Vitest)
npx vitest run src/components/SomeComponent.test.tsx  # Run a single test file
```

> Update these once `package.json` scripts are finalized.

## Project Structure

```
src/
  components/     # Reusable UI components
  sections/       # Page sections (Hero, About, Projects, Contact, etc.)
  hooks/          # Custom React hooks
  assets/         # Images, fonts, icons
  styles/         # Global styles or Tailwind config
  data/           # Static content (projects list, skills, etc.) — prefer .ts files over JSON
  App.tsx
  main.tsx
```

## Key Conventions

- **Content is data**: Portfolio content (projects, skills, experience) lives in `src/data/` as typed TypeScript objects, not hardcoded in JSX. Components consume these as props.
- **Component structure**: Each component in its own folder — `ComponentName/index.tsx` + `ComponentName.module.css` (or `.test.tsx` if tested).
- **TypeScript**: All props typed with interfaces (not inline types). Avoid `any`. Enable `strict: true` in `tsconfig.json`.
- **No default exports for data files**: Use named exports in `src/data/` so tree-shaking works and imports are explicit.
- **Accessibility**: Portfolio is a public-facing site — use semantic HTML (`<section>`, `<nav>`, `<main>`, `aria-*` where needed), especially for interactive elements.
