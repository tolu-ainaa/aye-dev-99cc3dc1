# CLAUDE.md

Marketing site for **Aye-Dev**, a website redesign service (live at https://www.ayedev.dev/). Single-page landing site, originally scaffolded with Lovable — changes pushed here sync back to Lovable.

## Stack
- Vite 5 + React 18 + TypeScript, React Router v6
- Tailwind CSS 3 + shadcn/ui (Radix primitives), framer-motion for animation, lucide-react icons
- Vitest + Testing Library (jsdom) for unit tests

## Commands
- `npm run dev` — dev server on http://localhost:8080
- `npm run build` — production build to `dist/`
- `npm run lint` — ESLint
- `npm test` — Vitest (runs `src/**/*.{test,spec}.{ts,tsx}`)

Use **npm** (`package-lock.json`). `bun.lock`/`bun.lockb` also exist from Lovable; bun isn't installed locally, so leave them alone.

## Layout
- `src/pages/Index.tsx` — composes the landing page from section components, in order: Navigation, Hero, Projects, HowItWorks, Services, WhyAyeDev, Contact, Footer
- `src/components/*.tsx` — the page sections (hand-written)
- `src/components/ui/` — generated shadcn/ui components; prefer adding new ones via the shadcn CLI rather than hand-editing
- `src/assets/` — before/after project screenshots used by `Projects` (WebP, max 1200px wide; keep new ones small)
- `public/` — favicon, `metaimage.png` (OG image), `robots.txt`, `sitemap.xml`
- `index.html` — SEO meta tags, Open Graph/Twitter cards; keep these in sync with copy changes
- Path alias: `@/` → `src/`
- New routes go in `src/App.tsx` **above** the catch-all `*` route

## Gotchas
- Contact form (`Contact.tsx`) POSTs to a Google Apps Script webhook with `mode: "no-cors"`, so the response is opaque and success is assumed — network failures/timeouts are caught, but errors inside the script won't surface.
- The free redesign concept is promised **within 48 hours**; the full site is a 1–2 week turnaround. Keep copy consistent with both.
- Testimonials section was removed because the quotes were placeholders; only add back real, attributable client quotes.
- Footer social icons still link to `#` pending real profile URLs.

## Tooling
- Playwright MCP server is configured (local scope) for driving the site in a browser — run `npm run dev` first, then point it at http://localhost:8080.
