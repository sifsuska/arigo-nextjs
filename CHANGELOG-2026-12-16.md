# Changelog - 2026-12-16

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
| `@next/next/no-img-element` | 260 warnings | All `<img>` tags converted to `next/image` `<Image>` with explicit `width`/`height` (48 files: layouts, components, banners, breadcrumbs) |
| `@typescript-eslint/no-unused-expressions` | 257 warnings | Vendored minified library, not project source (see ESLint config change below) |
| `@typescript-eslint/no-unused-vars` | 15 warnings | Removed dead code: unused Swiper config objects in `HeroAreaOne.tsx` and `BrandAreaThree.tsx`, unused iterator index in `Navmenu.tsx`, unused vars in vendored `matter.js` (now ignored) |
| `react/no-unescaped-entities` | 15 errors | Quotes and apostrophes in testimonial and blog copy escaped (`&ldquo;`/`&rdquo;`/`&apos;`) in `TestimonialAreaOne/Two/Three.tsx`, `BlogDetailsArea.tsx` |
| `@typescript-eslint/no-explicit-any` | 6 errors | Replaced with proper types: VanillaTilt element arrays (`AnimationProvider.tsx`), `MouseEvent` handler, `InView` boolean callback (`Count.tsx`), `children` prop (`Wrapper.tsx`), typed `wowjs` module declaration (`src/types/wowjs.d.ts`) |
| `react/jsx-no-comment-textnodes` | 7 errors | Literal `//` separator text wrapped as string expressions so it still renders (`Breacrumb.tsx`, `FooterOne.tsx`, `FooterThree.tsx`, `TestimonialAreaOne.tsx`) |
| `react/jsx-key` | 1 error | Added `key` prop to the menu iterator in `Navmenu.tsx` |

### ESLint config change

`public/assets/js/**` added to `globalIgnores` in `eslint.config.mjs`. These are third-party vendor scripts (minified `matter.js`, `matter-custom.js`) served as static assets, not bundled source; linting minified libraries only produces noise.

### Verification

- `npm run lint` exits 0 with no output.
- `npm run build` passes: compiled successfully, 19 routes prerendered.
- Production server smoke test: all 13 routes return 200.
- Browser check against the production build: 277 rendered images across 13 routes, zero broken, so the `<Image>` conversions did not break any layout.

### Notes for future work

- New `<img>` tags will be flagged again; use `next/image` `<Image>` with explicit dimensions in new code.
- The vendor ignore only covers `public/assets/js/`; vendored files placed elsewhere will be linted.
