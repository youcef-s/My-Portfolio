# youssef labtaimi

Personal site. Single page, statically prerendered, no client-side data fetching.

**Live:** https://youssef-labtaimi.vercel.app

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, Server Components by default |
| Styling | Tailwind CSS v4, CSS-first `@theme`, no config file |
| Fonts | `next/font` self-hosting Bricolage Grotesque + Instrument Sans + Geist Mono |
| Language | TypeScript, `strict` |

## How it is put together

**Content is data, not markup.** Everything the page says lives in typed modules
under `src/content/`: roles, projects, the full 42 transcript, awards and skills.
Components take that data and render it. Adding a project is one object in an
array; nothing in the JSX changes.

**The project count is derived.** `src/lib/stats.ts` counts validated projects
from the transcript data, so the figure above the academic record cannot drift
out of sync with the table inside it. The CPP modules collapse into one table
row but still count as nine projects, and in-progress work is left out.

**Client components are the exception.** Only the interactive pieces need the
browser, and only those carry `"use client"`:

- `SiteNav` for scroll position, the active section and the sliding marker
- `ProjectFilters` for domain filtering and the "Show all" toggle
- `Lightbox` for opening a screenshot or diagram at full size, on a native `<dialog>`
- `RepoLink` for the GitHub mark, which reads "Unavailable" when there is no public repository
- `motion.tsx`: the pointer spotlight, magnetic buttons, count-up stats, the
  timeline rail and the copy-email button
- `Reveal`, `PeekReveal` and `Year`

**The page works without JavaScript.** Every section is server-rendered, the
full project list is in the markup and shown by a `<noscript>` style, the scroll
reveal starts from its visible resting state, and `Reveal` only hides an
element after confirming it is below the fold.

**Dark only.** The palette lives as tokens on `:root` in `globals.css`, mirrored
in `lib/theme.ts` for the Open Graph card and the browser chrome colour. All
motion is switched off under `prefers-reduced-motion`.

## Layout

```
src/
  app/        layout (fonts, metadata), page, global theme tokens
  components/ presentation, server-first
  content/    typed source of truth for everything on the page
  lib/        stats derived from content
public/       résumé PDF
```

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```
