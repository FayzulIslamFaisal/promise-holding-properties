# SEO Implementation Report — Promise Assets Limited

**Repository:** `promise-holding-properties` (Next.js 15.5.12 App Router)  
**Target Domain:** `https://promiseassets.com`  
**Baseline Audit:** SEOmator CLI `v8.1.0` (2026-12-29) — Crawl: `86/100` (33 pages), CWV/Mobile: `83/100`

---

## 1. Executive Summary

This implementation addresses every code-level P0 Technical SEO, On-Page SEO, Structured Data, Accessibility, Core Web Vitals, Security Header, and AI/GEO discoverability gap identified in the SEOmator baseline audit of `https://promiseassets.com`.

All changes were implemented strictly within the `promise-holding-properties` Next.js 15 codebase without altering business logic, redesigning existing UI, or fabricating company/listing claims.

---

## 2. Root Causes Found & Implemented Fixes

### P0 — Technical SEO & Crawl Infrastructure
| Issue | Root Cause | Fix Implemented | Files |
| :--- | :--- | :--- | :--- |
| Invalid `/robots.txt` (missing `User-agent:` and `Sitemap:`) | No Next.js `robots.ts` or static `robots.txt`; Cloudflare returned default comment block | Added native Next.js `MetadataRoute.Robots` allowing public routes, disallowing `/api/`, `/dashboard/`, `/customer`, `/login`, demo routes, and declaring `Sitemap: https://promiseassets.com/sitemap.xml` | [src/app/robots.ts](file:///c:/Project/promise-assets/promise-holding-properties/src/app/robots.ts) |
| Missing `/sitemap.xml` (`404`) | No Next.js `sitemap.ts` | Added ISR-cached `MetadataRoute.Sitemap` combining 12 static indexable routes with live project, resort details, plot, and insight URLs from backend APIs | [src/app/sitemap.ts](file:///c:/Project/promise-assets/promise-holding-properties/src/app/sitemap.ts) |
| Missing canonical URLs (`0` on all 33 pages) & `metadataBase` warning | Neither `layout.tsx` nor page routes defined `metadataBase` or `alternates.canonical` | Created centralized `buildMetadata()` utility setting `metadataBase: new URL("https://promiseassets.com")`, per-route self-referencing canonicals, and `noindex, nofollow` on private/demo routes | [src/lib/seo.ts](file:///c:/Project/promise-assets/promise-holding-properties/src/lib/seo.ts), [src/app/layout.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/app/layout.tsx) |
| `<title>` and `<meta>` placed inside `<body>` on 17 dynamic pages | `RootLayout` forced `dynamic = "force-dynamic"` + uncached `no-store` fetches triggered Next.js 15 streaming metadata for bots not in built-in `htmlLimitedBots` | Added `htmlLimitedBots` regex (including `Googlebot`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `SEOmator`) in `next.config.ts`, enabled 5-minute ISR caching (`revalidate: 300`), and removed `force-dynamic` from `RootLayout` and cacheable pages | [next.config.ts](file:///c:/Project/promise-assets/promise-holding-properties/next.config.ts), [src/lib/api-client.ts](file:///c:/Project/promise-assets/promise-holding-properties/src/lib/api-client.ts) |
| 9 promotional banner URLs returning 404/`noindex` | `HeroSliderClient` linked promotional `HeaderBanner.slug` values directly to `/project/${slide.slug}` even when no `PAProject` matched | Added server-side slug resolution against `/api/projects` in `HeroSlider.tsx` so banners link only to valid active projects, `/services`, or `/project` | [src/components/home-page/HeroSlider.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/components/home-page/HeroSlider.tsx), [src/components/home-page/HeroSliderClient.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/components/home-page/HeroSliderClient.tsx) |

### Headings, HTML Validity & SSR Rendering Order
- **9 `<h1>` tags on Homepage / Multi-`<h1>` on subpages (`core-h1-single`, `js-h1-modified`)**: Updated `SectionTitle` to accept `as?: "h1" | "h2" | "h3"` defaulting to `"h2"`, restricted `HeroSliderClient` to emit `<h1>` only on slide index `0` (`<h2>` on subsequent slides), normalized any `<h1>` inside CMS article bodies (`InsightWrapper.tsx`) to `<h2>`, and upgraded `not-found.tsx` heading from `<h2>` to `<h1>`.
- **Out-of-order streaming (`First heading is H4`, `content-hidden-text`, missing `<nav>`)**: Removed root `src/app/loading.tsx` Suspense wrapper, removed `next/dynamic` wrappers around Server Components in `HomePageWrapper.tsx` and `AboutWrapper.tsx`, removed `ssr: false` from `MainHeader` in `Header-section.tsx`, and updated footer headings (`Quick Links`, `Our Company`, `Newsletter`) from `<h4>` to `<h2>`.
- **Invalid `<a> > <div>` nesting (`content-broken-html`)**: Refactored `ProjectCard.tsx` and `RelatedProjectCard.tsx` to use `<motion.article>` with a clean `<Link>` CTA instead of wrapping `<div>` and `<button>` inside `<a>`.

### Structured Data (JSON-LD), Social SEO & E-E-A-T
- Added reusable [JsonLd.tsx](file:///c:/Project/promise-assets/promise-holding-properties/src/components/seo/JsonLd.tsx) component and schema builders in [seo.ts](file:///c:/Project/promise-assets/promise-holding-properties/src/lib/seo.ts):
  - Global `Organization` + `RealEstateAgent` and `WebSite` (with verified NAP, social `sameAs`, logo, and `/insights?search=` `SearchAction`) in `RootLayout`.
  - `BreadcrumbList` across all indexable subpages, dynamic projects, plots, and insights.
  - `Article` JSON-LD + semantic `<time dateTime={...}>` and `"By Promise Assets Editorial Team"` attribution on `/insights/[slug]`.
  - `FAQPage` JSON-LD on `/services` matching the visibly rendered FAQs.
- Added unique 30–60 char titles, 120–160 char descriptions, Open Graph (`og:title`, `og:description`, `og:url`, `og:image`, `og:type`), and Twitter Card (`summary_large_image`) metadata across every public route, and `noindex, nofollow` on `/login`, `/customer`, `/dashboard`, and `/land-project/demo*`.

### LLM SEO / GEO Discoverability
- Added factual [public/llms.txt](file:///c:/Project/promise-assets/promise-holding-properties/public/llms.txt) summarizing Promise Assets Limited's entity details, core services, active developments, and verified contact endpoints.
- Enabled SSR `<nav>` and `<article>` landmarks and explicit AI search crawler access in `robots.ts` (`OAI-SearchBot`, `PerplexityBot`, `ChatGPT-User`).

### Performance, Accessibility & Security Headers
- **Performance**: Added 5-minute ISR caching (`next: { revalidate: 300 }`) across public read services (`setting`, `banner`, `project`, `blog`, `company-service`, `testimonial`, `about`, `value`, `career`, `member`), added `priority` on header logo (`Main-Header.tsx`), `loading="lazy"` + `sizes` on below-fold images/cards, `loading="lazy"` on `ProjectVideoThumbnail` YouTube iframe, and `formats: ["image/avif", "image/webp"]` in `next.config.ts`.
- **Accessibility**: Fixed duplicate `#email` ID (`id="footer-newsletter-email"` + `autoComplete="email"`), added `aria-label` to footer newsletter button, footer social links, carousel arrows/dots, testimonial navigation buttons, career search/filter controls, and descriptive `aria-label` on insight `"Read More"` links.
- **Security**: Configured `headers()` in `next.config.ts` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Strict-Transport-Security`, and `Content-Security-Policy`) and added `rel="noopener noreferrer"` to footer social links.

---

## 3. Files Created & Modified

### Created
- `src/lib/seo.ts`
- `src/components/seo/JsonLd.tsx`
- `src/app/robots.ts`
- `src/app/sitemap.ts`
- `public/llms.txt`

### Modified
- Configuration & Core: `next.config.ts`, `src/lib/api-client.ts`, `src/app/layout.tsx`, `src/app/not-found.tsx` (and deleted `src/app/loading.tsx`)
- API Services (ISR caching): `src/services/about.service.ts`, `src/services/banner.service.ts`, `src/services/blog.service.ts`, `src/services/career.service.ts`, `src/services/company-service.service.ts`, `src/services/member.service.ts`, `src/services/project.service.ts`, `src/services/setting.service.ts`, `src/services/testimonial.service.ts`, `src/services/value.service.ts`
- Routes: `src/app/(root)/page.tsx`, `about/page.tsx`, `services/page.tsx`, `project/page.tsx`, `project/[slug]/page.tsx`, `project/[slug]/details/page.tsx`, `project/[slug]/plot/[plotSlug]/page.tsx`, `land-project/[slug]/page.tsx`, `landowner/page.tsx`, `insights/page.tsx`, `insights/[slug]/page.tsx`, `career/page.tsx`, `contact/page.tsx`, `agent-list/page.tsx`, `all-related-projects/page.tsx`, `privacy-policy/page.tsx`, `terms-conditions/page.tsx`, `login/page.tsx`, `customer/page.tsx`, `src/app/(customer)/dashboard/page.tsx`
- Components: `Header-section.tsx`, `Main-Header.tsx`, `HomePageWrapper.tsx`, `HeroSlider.tsx`, `HeroSliderClient.tsx`, `ProjectTabViewsClient.tsx`, `ProjectVideoThumbnail.tsx`, `InsightsSectionClient.tsx`, `InsightCard.tsx`, `FooterTopArea.tsx`, `FooterWidgetArea.tsx`, `SectionTitle.tsx`, `SecondaryBanner.tsx`, `ProjectCard.tsx`, `TestimonialSlider.tsx`, `RelatedProject.tsx`, `RelatedProjectCard.tsx`, `PromiseResortDetails.tsx`, `ServiceWrapper.tsx`, `AboutWrapper.tsx`, `InsightHeader.tsx`, `InsightWrapper.tsx`, `OpenPositions.tsx`
