# Arigo - Creative Agency & Portfolio Next.js Template

A multipage creative agency and portfolio template built with Next.js 16 App Router, React 19, and TypeScript. Includes 3 home pages and 12 inner pages, GSAP scroll animations, custom cursor, Swiper sliders, and a video popup modal.

## Quick Start

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view the site.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Pages

Routes come from the App Router under `src/app`. Route groups `(homes)` and `(inner-pages)` do not affect URLs.

| Route | Page | Source |
|---|---|---|
| `/` | Home 01 | `src/app/page.tsx` |
| `/home-2` | Home 02 | `src/app/(homes)/home-2/page.tsx` |
| `/home-3` | Home 03 | `src/app/(homes)/home-3/page.tsx` |
| `/about` | About | `src/app/(inner-pages)/about/page.tsx` |
| `/service` | Services | `src/app/(inner-pages)/service/page.tsx` |
| `/service-details` | Service Details | `src/app/(inner-pages)/service-details/page.tsx` |
| `/team` | Team | `src/app/(inner-pages)/team/page.tsx` |
| `/team-details` | Team Details | `src/app/(inner-pages)/team-details/page.tsx` |
| `/testimonial` | Testimonials | `src/app/(inner-pages)/testimonial/page.tsx` |
| `/project` | Projects | `src/app/(inner-pages)/project/page.tsx` |
| `/project-details` | Project Details | `src/app/(inner-pages)/project-details/page.tsx` |
| `/blog` | Blog | `src/app/(inner-pages)/blog/page.tsx` |
| `/blog-standard` | Blog Standard | `src/app/(inner-pages)/blog-standard/page.tsx` |
| `/blog-details` | Blog Details | `src/app/(inner-pages)/blog-details/page.tsx` |
| `/contact` | Contact | `src/app/(inner-pages)/contact/page.tsx` |

The 404 page is a custom `src/app/not-found.tsx`. Navigation links are defined in `src/data/menu-data.ts`.

## Tech Stack

| Library | Used for |
|---|---|
| Next.js 16 / React 19 | App Router, server components for page metadata |
| GSAP | Scroll-triggered reveals, SplitText text animation, custom cursor |
| Swiper | Carousels (testimonials, brands, hero) |
| vanilla-tilt | Hover tilt on buttons and images |
| react-countup + react-intersection-observer | Animated counters |
| react-responsive-modal | Video popup |
| wowjs | Scroll reveal via `src/utils/utils.ts` |
| Bootstrap | Base grid/utility CSS loaded from `public/assets/css` |

All animation behavior is wired in `src/hooks/AnimationProvider.tsx`, mounted by `src/layouts/Wrapper.tsx` on each page.

## Project Structure

```
src/
├── app/                  # Routes (see table above)
│   ├── layout.tsx        # Root layout, Google Fonts (Instrument Sans, Phudu, Bricolage Grotesque)
│   └── globals.css
├── components/           # Section components grouped by feature (about/, hero/, service/, ...)
│   ├── homes/            # Page compositions for the 3 home variants
│   └── inner-pages/      # Page compositions for inner pages
├── data/menu-data.ts     # Navigation menu
├── hooks/AnimationProvider.tsx  # GSAP / tilt / cursor effects
├── layouts/              # Header, footer, mobile menu, Wrapper
├── styles/index.css      # Imports Swiper CSS + Bootstrap/custom CSS from public/assets
├── types/                # Shared types
└── utils/utils.ts        # WOW.js init
public/assets/            # img/, css/, scss/, js/, webfonts/
```

## Editing Content

- **Navigation**: `src/data/menu-data.ts`
- **Page sections**: components under `src/components/` are composed in `src/components/homes/*/index.tsx` and `src/components/inner-pages/*/index.tsx`
- **Fonts**: Google Fonts loaded in `src/app/layout.tsx`
- **Global styles**: `src/styles/index.css` pulls from `public/assets/css/`
- **Images**: `public/assets/img/` (referenced as `assets/img/...` in components)

## Deployment

The project is configured for standard Next.js server deployment (no static export). Deploy to any Node host:

```bash
npm run build
npm run start
```

A Vercel project config is included (`.vercel/project.json`, project `arigo-nextjs`); `npx vercel` deploys to it.

## PWA (Installable App)

The site was a plain Next.js app; it is now installable and works offline in production. Nothing in the original needed rewriting — the template already had the three things a PWA requires (HTTPS in production, a `src/app` root layout to inject head tags, and a logo to derive icons from). The work was additive.

### What a PWA requires, and how this repo satisfies it

| Requirement | Why it matters | How it is met here |
|---|---|---|
| Web app manifest with `name`, `short_name`, `display: standalone`, theme/background colors | Without it the browser has no name, icon or launch mode — no install prompt | `src/app/manifest.ts`, served at `/manifest.webmanifest` |
| Icons: 192×192, 512×512, plus a `maskable` variant | Chrome/Android reject install without 192 + 512; maskable prevents the OS from cropping the mark | `public/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (safe-zone padded) |
| 180×180 `apple-touch-icon` | iOS ignores manifest icons for the home-screen tile | `public/icons/apple-touch-icon.png`, linked via `metadata.icons.apple` |
| Service worker registered from a page | No SW, no installability and no offline support | `src/components/common/PwaRegister.tsx`, production-only |
| `themeColor` viewport meta | Colors the browser/status bar chrome to match the app | `viewport` export in `src/app/layout.tsx` (`#02090F`) |
| HTTPS (or localhost) | Service workers only run in secure contexts | Provided by Vercel / any HTTPS host; `localhost` counts |

### What was built

- **`src/app/manifest.ts`** — typed `MetadataRoute.Manifest`. Standalone display, portrait orientation, scope `/`, theme `#02090F` (the template's dark), white background, four icons.
- **`public/sw.js`** — plain service worker, no build step. Network-first for page navigations (fresh deploys always win) with the cached shell as offline fallback; stale-while-revalidate for same-origin static assets (chunks, CSS, images, fonts); cross-origin requests (Google Fonts) are passed straight through. `skipWaiting()` + `clients.claim()` so a new version takes over immediately; old caches are deleted on activate.
- **`src/components/common/PwaRegister.tsx`** — client component, registers `/sw.js` on `window.load`, skipped entirely under `next dev` (a dev-mode SW serves stale HMR chunks and causes "my change isn't showing").
- **`public/icons/`** — the red/blue mark from `public/assets/img/logo/logo.png` extracted (white wordmark dropped), centered on white, exported at 192, 512, maskable 512 and 180.
- **`src/app/layout.tsx`** — `viewport` export, `apple-touch-icon` metadata, `<PwaRegister />` in `<body>`.

### Verified

- `npm run build` compiles and TypeScript-checks clean; `/manifest.webmanifest` is prerendered as a static route.
- Served with `npm run start`: manifest returns valid JSON, `sw.js` → 200 `application/javascript`, all four icons → 200 with byte counts, and the HTML head contains the manifest, theme-color, viewport and apple-touch-icon tags.
- Real browser: service worker reaches `activated` with scope `/`; cache holds the precache plus visited pages; with the server killed the home page still renders fully from cache.

### Maintaining it

- Bump `CACHE` in `public/sw.js` when cached assets must be invalidated (e.g. a redesign shipped under the same filenames).
- Offline support only starts after one online visit; a first-ever load with no network shows the browser's own offline page, not the site (there is no dedicated offline route).
- `npm run dev` does not register the service worker — test PWA behavior against a production build.
- No `basePath` is set; if one is added later, update `start_url`, `scope`, icon paths in `src/app/manifest.ts` and `PRECACHE`/fallback URLs in `public/sw.js` together.

## Notes

- `download-images.mjs` is a one-off utility that fetched images from the live demo into `public/assets/img/`; it is not part of the site.
- Header dropdowns include links to `/error` and pages listed in `src/data/menu-data.ts` that have no route in `src/app`; those links 404 until matching pages are added.
