# AGENTS.md

Single-page personal portfolio. Next.js 16 (App Router) + React 19 + Tailwind CSS v4. npm with `package-lock.json`; no tests or CI.

## Commands

- `npm run dev`: dev server at http://localhost:3000
- `npm run lint` and `npx tsc --noEmit`: both should be clean
- `npm run build`: production build; run it for risky changes since there are no tests

## Conventions

- All facts and text live in `lib/content.ts`. Every claim must be true and checkable; do not add numbers without a source.
- Colour tokens are CSS variables in `app/globals.css`, mapped to Tailwind names (`bg-paper`, `text-soft`, `border-line`, `text-green`, `bg-sun`). Yellow (`sun`) only marks the one thing that matters in a view, and never colours text.
- Light and dark are set by `data-theme` on `<html>`; the inline script in `app/layout.tsx` picks it before first paint.
- Fonts come from `next/font` and their variables must stay on `<html>`, or they stop applying.
- Motion: `Reveal` marks a block as seen once, and `globals.css` plays it. Animate only opacity, transform and clip-path, play once, and respect reduced motion.
- `Contact.tsx` opens Gmail or the email app. There is no backend.
