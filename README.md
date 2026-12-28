# Ahnaf Shikder Arnob — portfolio

Built with [Astro](https://astro.build): one static page made from reusable components, with almost no JavaScript sent to visitors.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server at http://localhost:4321 |
| `npm run build` | Type check, then build the site into `dist/` |
| `npm run preview` | Serve the built `dist/` folder |

Set `SITE_URL` (for example `https://example.com`) when building for production. Canonical links, sharing tags, `sitemap.xml` and `robots.txt` are generated from it.

Set `PUBLIC_FORM_ENDPOINT` to the URL that should receive the inquiry form (a form service or your own function). Without it, sending opens the visitor's email app with the inquiry filled in.

## Where things live

- `src/data/` — all page content: projects, services, timeline, articles, process steps, contact links. Edit content here, not in the components.
- `src/components/` — the reusable components, grouped by section.
- `src/styles/tokens.css` — colours, fonts, radii and shadows from the design handoff.
- `src/scripts/scroll-progress.ts` — the scroll line, side rail and timeline (desktop only).
- `src/assets/images/` — images that get optimised (AVIF/WebP) at build time.
- `public/` — files served as they are: the CV, the blog and the four posts (still on the old design), and their images.

## Layout ranges

Above 1000 px follows the desktop design, 641–1000 px is the desktop layout collapsed, and 640 px and below follows the mobile design.
