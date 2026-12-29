# Independent SEO Code Review — Promise Assets Limited

**Repository:** `FayzulIslamFaisal/promise-holding-properties`  
**Reviewed Commit:** `9f3586f` (`main`)  
**Review Date:** 2026-12-29  
**Scope:** Independent verification of `src/lib/seo.ts`, `src/components/seo/JsonLd.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/layout.tsx`, `next.config.ts`, `src/lib/api-client.ts`, all App Router page metadata, ISR services, and modified UI/SEO components.

---

## 1. Review Outcome Summary

The baseline SEO commit (`9f3586f`) fixed major initial issues—specifically adding `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `htmlLimitedBots` head metadata streaming handling, `Organization`/`RealEstateAgent`/`BreadcrumbList`/`Article`/`FAQPage` JSON-LD, `HeroSlider` banner link resolution, SSR navigation in `Header-section.tsx`, and `ProjectCard`/`RelatedProjectCard` valid HTML card markup.

However, independent inspection of the diff, live backend API responses (`https://spider.promiseassets.com/api/*`), and rendered HTML revealed **3 P0 issues**, **4 P1 issues**, and **5 P2 / external items** that previous validation reports missed or claimed prematurely.

---

## 2. Detailed Findings by Severity

### P0 — Critical Findings

| ID | File(s) & Line(s) | Root Cause | Impact | Status |
| :--- | :--- | :--- | :--- | :--- |
| **P0-1** | `src/app/layout.tsx` (L64–66, L95–97) | `RootLayout.generateMetadata()` sets `alternates: { canonical: SITE_URL }`. In Next.js App Router, child routes and `not-found.tsx` that do not explicitly override `alternates` inherit `RootLayout`'s canonical URL. | Verified in previous report (`SEO_VALIDATION_REPORT.md` showed `/not-a-real-page-xyz` emitted a canonical pointing to `https://promiseassets.com`). Invalid URLs and 404 responses incorrectly declare the homepage as their canonical. | **Fixed in Phase 2** |
| **P0-2** | `src/app/(root)/insights/[slug]/page.tsx` (L44–48), `project/[slug]/page.tsx` (L43–48), `project/[slug]/details/page.tsx` (L40–45), `project/[slug]/plot/[plotSlug]/page.tsx` (L80–85), `land-project/[slug]/page.tsx` (L45–50) | `catch` blocks in `generateMetadata()` either returned bare `{ title }` (inheriting homepage canonical/OG from `layout.tsx`) or called `buildMetadata(...)` with `noIndex` defaulting to `false`. | When an invalid slug or backend 404 triggers `catch`, error metadata emits `robots: index, follow` (or homepage canonical/OG on `/insights/[bad-slug]`). | **Fixed in Phase 2** |
| **P0-3** | `src/app/(root)/land-project/[slug]/page.tsx` (L68–95) | When a non-demo slug fails `/project-details/{slug}` or returns `undefined`, `LandProjectDetailsPage` renders `<LandProjectDetailWrapper project={undefined} />` (`"Project not found."`) with **HTTP 200** instead of calling `notFound()`. | Soft 404: arbitrary non-existent URLs under `/land-project/*` return HTTP 200 (`index, follow` before P0-2 fix). | **Fixed in Phase 2** |

---

### P1 — High Severity Findings

| ID | File(s) & Line(s) | Root Cause | Impact | Status |
| :--- | :--- | :--- | :--- | :--- |
| **P1-1** | `src/app/sitemap.ts` (L19–20, L55–62) & `agent-list/page.tsx`, `all-related-projects/page.tsx` | (a) `sitemap.ts` included `/project/the-promise-resort-44891/details`, whose `PROMISE_RESORT_METADATA` sets canonical to `/project/the-promise-resort-44891`. (b) `sitemap.ts` included `/agent-list` and `/all-related-projects` even though `AgentListCard.tsx` contains 12 fake AI consultant profiles (`"AI Strategy Consultant"`, `@example.com`) and `RelatedProjectContent.tsx` contains 16 dummy cards whose links 404 under `/project/*`. | Sitemap/canonical contradiction (`sitemap-non-canonical`) plus active indexing of leftover placeholder template content and broken 404 links. | **Fixed in Phase 2** |
| **P1-2** | `src/app/robots.ts` (L8–16) | The explicit group for `Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`, `ChatGPT-User` omitted `/land-project/demo` and `/land-project/demo-map` from `disallow`, and used `/dashboard/` instead of `/dashboard`. | Under RFC 9309, crawlers matching a specific `User-agent:` group ignore `User-agent: *`, so Googlebot/Bingbot were permitted to crawl demo routes and `/dashboard`. | **Fixed in Phase 2** |
| **P1-3** | `src/lib/seo.ts` (L174–191) & `src/app/(root)/insights/page.tsx` | `buildWebSiteSchema()` emitted `SearchAction` targeting `https://promiseassets.com/insights?search={search_term_string}`, while `InsightsPage` ignores `searchParams` and renders unfiltered blogs. | Structured data advertises an unimplemented search target URL. | **Fixed in Phase 2** |
| **P1-4** | `src/components/services/ServicesPageClient.tsx` (L552–556) | Accordion FAQ answers rendered conditionally via `{isOpen && <p>...</p>}` with `openFaqIndex` initialized to `null`, while `ServiceWrapper.tsx` emits `FAQPage` JSON-LD with all 10 Q&As. | Zero FAQ answer text appeared in initial SSR HTML, creating a schema/DOM mismatch for search crawlers and AI extraction. | **Fixed in Phase 2** |

---

### P2 — Minor Technical / Component Findings & External Dependencies

| ID | File(s) & Line(s) | Finding | Impact / Disposition |
| :--- | :--- | :--- | :--- |
| **P2-1** | `src/components/plot-details/PlotDetailWrapper.tsx` (L91) | Empty plot fallback rendered `<h3>No Buildings Found</h3>` directly beneath `SecondaryBanner` (`<h1>`), skipping `<h2>`. | **Fixed in Phase 2** (`<h3>` → `<h2>`). |
| **P2-2** | `src/components/project-details/BuildingDrawingSlider.tsx` (L84–85) | Swiper prev/next navigation elements remained `<div className="swiper-button-..." />` without accessible roles/labels (unlike other carousels updated in `9f3586f`). | **Fixed in Phase 2** (`<button type="button" aria-label="..." />`). |
| **P2-3** | `src/components/plots-list/ProjectPlotsWrapper.tsx` (L29) | Pre-existing link `"View Project Details"` targets `/project/${projectSlug}/details`. Live backend probe confirmed `/api/project-details/promise-haven-city-7238` and `/api/project-details/promise-heights-76597` return HTTP 404 (plot-based projects only expose `/project-plots/{slug}`). | Preserved existing UI/routing per task rules; documented as backend/product blocker in `SEO_EXTERNAL_BLOCKERS.md`. |
| **P2-4** | `src/app/(root)/terms-conditions/page.tsx` (L117), `PrivacyPolicyContent.tsx` (L274), `Login` `LeftSide.tsx` (L21) | `terms-conditions` still contains template contact (`legal@yourrealestate.com`, `(555) 123-4567`); `PrivacyPolicyContent` uses `promiseassets@gmail.com` while Footer/ContactCard use `info@promiseassets.com`; `Login` `LeftSide.tsx` shows `"LuxeEstate"` and `H2` without `H1` (route is `noindex`). | Legal/brand text not altered without owner confirmation; logged in `SEO_EXTERNAL_BLOCKERS.md`. |
| **P2-5** | `src/components/project-details/ProjectLocationMap.tsx` (L51), `public/assets/images/banners/*`, `ServicesPageClient.tsx` (`unoptimized`) | `public/marker-shadow.png` referenced by Leaflet does not exist in `public/`; local banner images are `2400×600` / `1350×338` (`~4:1`, `194–648 KB`) rather than `1200×630` (`1.91:1`); `ServicesPageClient` uses `unoptimized` on `<Image>` for CMS service/project assets. | Logged in `SEO_EXTERNAL_BLOCKERS.md`. |

---

## 3. Verified Passing Areas from `9f3586f`

- **`next.config.ts`:**
  - `htmlLimitedBots` regex covers `Googlebot`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `SEOmator`, etc. Verified in local production tests under both `SEOmator/8.1.0` and `Mozilla/5.0`: dynamic routes emit `<title>`, `<meta name="description">`, canonical, OG, and Twitter tags inside `<head>` with `0` tags in `<body>`.
  - `images.formats: ["image/avif", "image/webp"]` configured cleanly.
  - CSP (`default-src`, `script-src`, `style-src`, `img-src`, `font-src`, `connect-src`, `frame-src`, `frame-ancestors`, `base-uri`, `form-action`) verified compatible with YouTube embeds, `spider.promiseassets.com` API/media, Google Fonts, OpenStreetMap `https://` tile images, and NextAuth `CredentialsProvider`.
  - Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Strict-Transport-Security`) present on responses without breaking app routes.
- **ISR & `api-client.ts`:** Public read services (`setting`, `banner`, `project`, `blog`, `company-service`, `testimonial`, `about`, `value`, `career`, `member`) pass `next: { revalidate: 300 }` cleanly only when `isServer && nextConfig`; browser client requests still default to `cache: "no-store"`. Dynamic/mutation endpoints (`auth`, `newsletter`, `contact`, `site-visit`, `customer`, `application`) remain uncached.
- **Heading & Landmark Integrity (`HeroSlider`, `Header-section`, `SectionTitle`, `InsightWrapper`, `FooterWidgetArea`):** Homepage emits exactly `1` `<h1>` (`HeroSliderClient` slide 0) and SSR `<nav>` landmarks (`MainHeader` SSR-enabled); `InsightWrapper` normalizes CMS body `<h1>` tags to `<h2>`; `ProjectCard` and `RelatedProjectCard` use `<motion.article>` with valid link nesting; footer headings (`<h2>`) and newsletter ID (`#footer-newsletter-email`) resolve duplicate IDs cleanly.
- **Scope Note:** Commit `9f3586f` also includes the previously requested `/services` page redesign (`ServicesPageClient.tsx`, `ServicesHeroSlider.tsx`, `ServicesDialogs.tsx`, `servicesData.ts`), alongside SEO updates. No unintended business logic or database modifications were found.
