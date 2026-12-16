# Changelog - 2026-12-16

Two changesets landed today: PWA support (commit `4e087df`) and a full ESLint cleanup (commit `844a582`). Details below, ESLint first.

## ESLint cleanup: 561 problems to zero

`npm run lint` went from **561 problems (29 errors, 532 warnings)** to **0 errors, 0 warnings** (exit code 0). Every error was fixed in source code; nothing was suppressed with inline `eslint-disable` comments.

### Summary

| Before | After |
| --- | --- |
| 29 errors | 0 |
| 532 warnings | 0 |

53 files changed across `src/`, `public/`, and `eslint.config.mjs`.

### What was fixed

| Rule | Count | Resolution |
| --- | --- | --- |
| `@next/next/no-img-element` | 260 warnings | All `<img>` tags converted to `next/image` `<Image>` with explicit `width`/`height` read from each file's real pixel size (48 files: layouts, components, banners, breadcrumbs) |
| `@typescript-eslint/no-unused-expressions` | 257 warnings | Vendored minified library, not project source (see ESLint config change below) |
| `@typescript-eslint/no-unused-vars` | 15 warnings | Removed dead code: unused Swiper config objects in `HeroAreaOne.tsx` and `BrandAreaThree.tsx`, unused iterator index in `Navmenu.tsx`, unused vars in vendored `matter.js` (now ignored) |
| `react/no-unescaped-entities` | 15 errors | Quotes and apostrophes in testimonial and blog copy escaped (`&ldquo;`/`&rdquo;`/`&apos;`) in `TestimonialAreaOne/Two/Three.tsx`, `BlogDetailsArea.tsx` |
| `@typescript-eslint/no-explicit-any` | 6 errors | Replaced with proper types: VanillaTilt element arrays (`AnimationProvider.tsx`), `MouseEvent` handler, `InView` boolean callback (`Count.tsx`), `children` prop (`Wrapper.tsx`), typed `wowjs` module declaration (`src/types/wowjs.d.ts`) |
| `react/jsx-no-comment-textnodes` | 7 errors | Literal `//` separator text wrapped as string expressions so it still renders (`Breacrumb.tsx`, `FooterOne.tsx`, `FooterThree.tsx`, `TestimonialAreaOne.tsx`) |
| `react/jsx-key` | 1 error | Added `key` prop to the menu iterator in `Navmenu.tsx` |

### ESLint config change

`public/assets/js/**` added to `globalIgnores` in `eslint.config.mjs`. These are third-party vendor scripts (minified `matter.js`, `matter-custom.js`) served as static assets, not bundled source; linting minified libraries only produces noise.

### Image migration detail

- 20 of the 260 tags point at source images ≥800 px wide; those also got `sizes="100vw"` so Next serves a viewport-sized candidate instead of upscaling a small one. The remaining 240 sources are small enough that intrinsic size is the right delivery.
- The two dynamic menu thumbnails (`src={sub_item.img}`) became `` src={`/${sub_item.img}`} width={410} height={410} ``, matching the demo screenshot size.
- Render path is now Next's optimizer: `/_next/image?url=%2Fassets%2Fimg%2Flogo%2Flogo.png&w=256&q=75` → 200 `image/png` (checked against the production build).

### Verification

- `npm run lint` exits 0 with no output.
- `npm run build` passes: compiled successfully, 19 routes prerendered.
- Production server smoke test: all 13 routes return 200.
- Browser check against the production build: 277 rendered images across 13 routes, zero broken, so the `<Image>` conversions did not break any layout.

### Notes for future work

- New `<img>` tags will be flagged again; use `next/image` `<Image>` with explicit dimensions in new code.
- The vendor ignore only covers `public/assets/js/`; vendored files placed elsewhere will be linted.
- `next/image` needs real dimensions; if preview images are swapped for different sizes, update those numbers. `sizes="100vw"` is a blanket viewport-width assumption — fine for full-bleed art, revisit if fixed-width layouts are introduced.

---

## PWA support — commit `4e087df`

Made the site installable with offline support. The README's "PWA (Installable App)" section holds the requirement table and maintenance rules; this is the change record.

Added:

- `src/app/manifest.ts` — typed `MetadataRoute.Manifest`, served at `/manifest.webmanifest`. Standalone display, portrait, scope `/`, theme `#02090F`, white background, four icons.
- `public/sw.js` — service worker: network-first navigations with cached-shell offline fallback, stale-while-revalidate for same-origin static assets, cross-origin (Google Fonts) passed through untouched, `skipWaiting()` + `clients.claim()`, stale caches deleted on activate.
- `src/components/common/PwaRegister.tsx` — registers `/sw.js` on `window.load`, skipped entirely under `next dev` so a dev-mode worker cannot serve stale HMR chunks.
- `public/icons/` — 192, 512, maskable 512 (safe-zone padded) and 180 apple-touch icons, generated from the red/blue mark in `public/assets/img/logo/logo.png` with the white wordmark dropped.

Changed:

- `src/app/layout.tsx` — `viewport` export (`themeColor`, device-width), `apple-touch-icon` in metadata, `<PwaRegister />` in the body.
- `README.md` — PWA section: requirement table, artifacts, verification, maintenance notes.

Verified: build prerenders `/manifest.webmanifest`; manifest JSON valid; `sw.js` served as `application/javascript`; all four icons return 200; service worker reaches `activated` at scope `/`; with the server killed, the home page still renders fully from cache.

---

## Still open (not addressed today)

- `src/app/layout.tsx` metadata is still the scaffold default: `title: "My App"`, `description: "Generated by Next.js"`.
- `src/data/menu-data.ts` links to `/error`, which has no route (`not-found.tsx` handles 404s).
- `matter-js` is in `package.json` with `@types/matter-js`, but no component imports it; the vendored `public/assets/js/matter*.js` are loaded by `ServiceAreaTwo.tsx` via `<script>` tags instead.
