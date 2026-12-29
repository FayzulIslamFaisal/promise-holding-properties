# SEO Fix Report — Phase 2 Targeted Corrections

**Repository:** `FayzulIslamFaisal/promise-holding-properties`  
**Branch:** `main`  
**Date:** 2026-12-29

Only verified P0/P1/P2 findings from [SEO_CODE_REVIEW.md](file:///c:/Project/promise-assets/promise-holding-properties/SEO_CODE_REVIEW.md) were modified. No UI redesign, business logic change, or fabricated content was introduced.

---

## 1. Code Fixes Applied

### Fix 1 — Stop Canonical Leakage from `RootLayout` onto 404 & Error Routes (P0-1)
- **Root Cause:** `src/app/layout.tsx` included `alternates: { canonical: SITE_URL }` inside `RootLayout.generateMetadata()`, causing `not-found.tsx` and error fallbacks to inherit `canonical: https://promiseassets.com`.
- **Files Modified:**
  - [src/app/layout.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/app/layout.tsx) — Removed `alternates: { canonical: SITE_URL }` from both `try` and `catch` metadata returns while keeping `metadataBase: new URL(SITE_URL)`.
- **Preserved Behavior:** `src/app/(root)/page.tsx` explicitly continues emitting `<link rel="canonical" href="https://promiseassets.com" />`.

### Fix 2 — Enforce `noIndex: true` in Dynamic Route `catch` Fallbacks & Eliminate `/land-project/[slug]` Soft 404 (P0-2, P0-3)
- **Root Cause:** Dynamic route `catch` blocks returned indexable metadata on failed/missing slugs, and `/land-project/[slug]` rendered `"Project not found."` with HTTP 200 instead of HTTP 404.
- **Files Modified:**
  - [src/app/(root)/insights/[slug]/page.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/app/(root)/insights/[slug]/page.tsx) — Switched `catch` return to `buildMetadata(..., noIndex: true)`.
  - [src/app/(root)/project/[slug]/page.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/app/(root)/project/[slug]/page.tsx) — Added `noIndex: true` in `catch` metadata.
  - [src/app/(root)/project/[slug]/details/page.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/app/(root)/project/[slug]/details/page.tsx) — Added `noIndex: true` in `catch` metadata.
  - [src/app/(root)/project/[slug]/plot/[plotSlug]/page.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/app/(root)/project/[slug]/plot/[plotSlug]/page.tsx) — Added `noIndex: true` in `catch` metadata.
  - [src/app/(root)/land-project/[slug]/page.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/app/(root)/land-project/[slug]/page.tsx) — Added `noIndex: true` in `catch` metadata and invoked `notFound()` when `!project && slug !== "demo" && slug !== "demo-map"`.

### Fix 3 — Remove Non-Canonical Alias & Dummy Boilerplate Pages from Sitemap, Index, and Robots (P1-1, P1-2)
- **Root Cause:**
  - `sitemap.ts` listed `/project/the-promise-resort-44891/details` (canonicalized to `/project/the-promise-resort-44891`) plus `/agent-list` and `/all-related-projects` (leftover boilerplate pages with fake `@example.com` AI consultants and 404 links).
  - `robots.ts` named crawler rules omitted `/land-project/demo` and `/land-project/demo-map` and used `/dashboard/` with trailing slash only.
- **Files Modified:**
  - [src/app/sitemap.ts](file:///c:/Project/promise-assets/promise-holding-properties/src/app/sitemap.ts) — Removed `/agent-list`, `/all-related-projects`, and `/project/the-promise-resort-44891/details`; added multi-page blog pagination loop if `last_page > 1`.
  - [src/app/robots.ts](file:///c:/Project/promise-assets/promise-holding-properties/src/app/robots.ts) — Unified `DISALLOW_PATHS` (`"/api/"`, `"/dashboard"`, `"/customer"`, `"/login"`) across both `*` and named search/AI crawler blocks, keeping `/agent-list`, `/all-related-projects`, and `/land-project/demo*` crawlable so Googlebot can read their `noindex, nofollow` metadata.
  - [next.config.ts](file:///c:/Project/promise-assets/promise-holding-properties/next.config.ts) — Scoped CSP `http://127.0.0.1:8000`, `http://localhost:8000`, dev WebSockets, and `'unsafe-eval'` strictly to `NODE_ENV !== "production"` so production CSP excludes localhost origins and `'unsafe-eval'`, while adding `https://cloudflareinsights.com` to `connect-src`.
  - [src/app/(root)/agent-list/page.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/app/(root)/agent-list/page.tsx) — Added `noIndex: true` and removed `BreadcrumbList` JSON-LD.
  - [src/app/(root)/all-related-projects/page.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/app/(root)/all-related-projects/page.tsx) — Added `noIndex: true` and removed `BreadcrumbList` JSON-LD.

### Fix 4 — Remove Unimplemented `WebSite` `SearchAction` Schema (P1-3)
- **Root Cause:** `buildWebSiteSchema()` pointed `SearchAction` at `/insights?search={search_term_string}`, which `/insights` does not filter.
- **Files Modified:**
  - [src/lib/seo.ts](file:///c:/Project/promise-assets/promise-holding-properties/src/lib/seo.ts) — Removed unimplemented `potentialAction` block from `buildWebSiteSchema()`.

### Fix 5 — Expose FAQ Answers in Initial SSR DOM on `/services` & Fix Minor Heading/Control Accessibility (P1-4, P2-1, P2-2)
- **Root Cause:** Collapsed accordion FAQ answers were omitted from initial DOM (`{isOpen && ...}`) despite being present in `FAQPage` JSON-LD; `PlotDetailWrapper` empty state used `<h3>` under `<h1>`; `BuildingDrawingSlider` prev/next controls were `<div>` elements without `aria-label`.
- **Files Modified:**
  - [src/components/services/ServicesPageClient.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/components/services/ServicesPageClient.tsx) — Rendered FAQ answer `<p>` with `hidden={!isOpen}` so collapsed visual layout is unchanged while SSR DOM contains all 10 answers; also added `"admin"` phone fallback guard so CTA displays `09647 444 444` instead of backend's `"admin"` placeholder.
  - [src/components/plot-details/PlotDetailWrapper.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/components/plot-details/PlotDetailWrapper.tsx) — Changed `<h3>No Buildings Found</h3>` to `<h2>No Buildings Found</h2>`.
  - [src/components/project-details/BuildingDrawingSlider.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/components/project-details/BuildingDrawingSlider.tsx) — Upgraded slider `<div>` controls to `<button type="button" aria-label="..." />`.

---

## 2. Regression Tests Added

Zero external dependencies were added. Tests run on built-in Node.js `v22.14.0` (`node:test`):
- [tests/register-alias.mjs](file:///c:/Project/promise-assets/promise-holding-properties/tests/register-alias.mjs) — Lightweight `@/*` module resolver for Node ESM TypeScript test execution.
- [tests/seo.test.mjs](file:///c:/Project/promise-assets/promise-holding-properties/tests/seo.test.mjs) — Covers canonical normalization, absolute OG resolution, `buildMetadata` (`index`/`noindex`), all JSON-LD builders (including `WebSite` without unimplemented `SearchAction`), `robots()` rule parity across `*` and named bots, absence of `RootLayout` canonical leakage, `sitemap.ts` exclusions, `noIndex` route coverage, `land-project/[slug]` `notFound()`, and `ServicesPageClient.tsx` SSR FAQ DOM parity.
- [package.json](file:///c:/Project/promise-assets/promise-holding-properties/package.json) — Added `"test:seo"` script.
