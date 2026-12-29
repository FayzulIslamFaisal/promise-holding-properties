# External Blockers — CMS, Content, Design Tokens & Search Analytics

**Date:** 2026-12-29  
**Policy:** No business specs, legal contacts, prices, or analytics IDs were fabricated in source files. All items below require business-owner confirmation, CMS admin updates, or external account access.

---

## 1. Backend / CMS & Content Blockers (Phase 7)

| Blocker | Observed Evidence | Required Action (Owner / CMS Admin) |
| :--- | :--- | :--- |
| **`/api/settings` null values & placeholder phone** | Live API `GET https://spider.promiseassets.com/api/settings` returns `site_name: null`, `site_email: null`, `site_address: null`, `site_logo: null`, `seo_settings: { meta_title: null, meta_keywords: null, meta_description: null }`, and `site_phone: "admin"`. | Populate verified company name, official email, Dhaka corporate address, phone numbers, logo/favicon URLs, and default SEO title/description inside the Laravel/CMS backend settings panel. |
| **Placeholder Legal Contact in Terms & Email Mismatch in Privacy Policy** | `src/app/(root)/terms-conditions/page.tsx` line 117 contains placeholder `legal@yourrealestate.com` and `(555) 123-4567`. `src/app/(root)/privacy-policy/PrivacyPolicyContent.tsx` line 274 displays `promiseassets@gmail.com` while Footer/ContactCard use `info@promiseassets.com`. | Business owner to confirm the approved legal contact email/phone and working hours for Terms & Conditions and confirm whether Privacy Policy should use `info@promiseassets.com`. |
| **Placeholder Pages: `/agent-list` & `/all-related-projects`** | `src/components/agent-list/AgentListCard.tsx` lists 12 template AI profiles (`"Sarah Johnson — AI Strategy Consultant"`, `@example.com`); `src/components/related-project/RelatedProjectContent.tsx` lists 16 hardcoded cards linking to 404 `/project/*` slugs. | Currently set to `noindex, nofollow` and excluded from `sitemap.xml`/`robots.txt`. Provide verified real advisor profiles / valid project links, or remove the pages if unneeded. |
| **Plot Project `/details` 404 Links** | `src/components/plots-list/ProjectPlotsWrapper.tsx` line 29 links `"View Project Details"` to `/project/${projectSlug}/details`. Probing `https://spider.promiseassets.com/api/project-details/promise-haven-city-7238` and `.../promise-heights-76597` returns **HTTP 404**. | Populate `/api/project-details/{slug}` data for active projects in the backend CMS or decide with the product owner whether the `"View Project Details"` button should only show when details exist. |
| **Oversized Local & CMS Images (`>200 KB`)** | Local `public/assets/images/` measurements show `banner.png` (`2190.7 KB`), `not-found.png` (`1634.7 KB`), `banner2.png` (`1534.1 KB`), `img1.jpg` (`1211.3 KB`), `banner7.png` (`1133.6 KB`), `customer-enquiry-banner.jpg` (`648.4 KB`), `Services.png` (`644.2 KB`), `About.png` (`586.0 KB`). CMS thumbnails on `ServicesPageClient` also use `unoptimized`. | Compress hero/banner images to `<150–250 KB` WebP/AVIF or optimized JPEG/PNG without sacrificing visual quality; compress CMS uploads on `spider.promiseassets.com`. |
| **1200×630 Social Share (`og:image`) Dimensions** | Measured banner files (`projects-banner.jpg`, `Services.png`, `About.png`, `Contact.png`, `Landowner.png`, `media-banner.jpg`, etc.) are `2400×600` (`4:1`) or `1350×338` (`3.99:1`), not `1200×630` (`1.91:1`). | Create and upload dedicated `1200×630` Open Graph social preview assets per core page/project so Facebook/LinkedIn/X previews do not crop key imagery. |
| **Thin Editorial Content on Landing Pages** | `/project`, `/landowner`, `/contact`, and `promise-heights-76597` rely on concise intro sections and sparse CMS copy. | Add verified project overviews, RAJUK/legal documentation process guides (only verified facts), landowner FAQ blocks, and office/consultation instructions. |
| **YouTube Video Captions (`ProjectVideoThumbnail.tsx`)** | Embedded video `https://www.youtube.com/embed/fM98yvsfH04` requires English/Bengali subtitles in YouTube Studio (`a11y-video-captions`). | Enable/upload `.srt` captions in YouTube Studio under `@PromiseAssetsLtd`. |
| **Gold Brand `--primary` Text Contrast in Light Mode & Missing Leaflet `marker-shadow.png`** | `globals.css` `--primary` (`oklch(72.95% 0.110 85.13)`) has `< 4.5:1` contrast on white backgrounds for small text/badges. Separately, `ProjectLocationMap.tsx` references `/marker-shadow.png`, which does not exist in `public/`. | Approve adding a darker accessible light-mode text token (`--primary-text`, matching the `#8b6c2e` pattern already used on `/services`) for light-background text/links, and add Leaflet `public/marker-shadow.png`. |

---

## 2. Search Console, Analytics & Local SEO Setup (Phase 8)

> [!IMPORTANT]
> Account access to Google Search Console, Bing Webmaster Tools, Google Analytics 4, and Google Business Profile is not present in this environment. Status: **PENDING external account setup**.

1. **Google Search Console (Domain Property & Sitemap)**
   - Add Domain Property `promiseassets.com` in Google Search Console using Cloudflare DNS `TXT` record verification.
   - Submit `https://promiseassets.com/sitemap.xml` under **Indexing → Sitemaps** after production deploy.
   - Use **URL Inspection** on `/`, `/services`, `/project`, `/project/the-promise-resort-44891`, and `/insights/...` to verify live indexing and valid rich results (`Organization`, `BreadcrumbList`, `Article`, `FAQPage`).

2. **Bing Webmaster Tools**
   - Import directly from Google Search Console or verify via DNS `CNAME`/`TXT` record.
   - Submit `https://promiseassets.com/sitemap.xml` (also improves visibility in Bing / Copilot / ChatGPT Search indexes).

3. **Google Analytics 4 & Conversion Events**
   - Verified via repo scan: **no GA4 (`G-*`) or Google Tag Manager script is currently installed in `src/`**.
   - Once an approved GA4 Measurement ID (`NEXT_PUBLIC_GA_MEASUREMENT_ID`) is supplied:
     - Load `@next/third-parties/google` (`GoogleAnalytics`) in `src/app/layout.tsx` (after updating CSP in `next.config.ts` to allow `https://www.googletagmanager.com` and `https://www.google-analytics.com`).
     - Trigger conversion events on verified form submission success handlers:
       - `contact_form_submit` in `src/components/project-details/ContactForm.tsx`
       - `book_site_visit_submit` in `BookSiteVisitModal` (`SiteVisitProvider`)
       - `landowner_inquiry_submit` in `src/components/landowner/LandContactForm.tsx`

4. **Google Business Profile Verification**
   - Verify or audit the existing profile for **Promise Assets Limited** (`Khaja Super Market, 2nd to 7th Floor, Kallyanpur Bus Stop, Mirpur Road, Dhaka-1207`, phone `+880 9647 444 444`, website `https://promiseassets.com`).
   - Existing verified Google Review link (`https://g.page/r/CeuF_JFeh0HwECE/review` in `GoogleReviewButton.tsx`) confirms an active GBP listing exists; ensure primary category (`Real estate agency` / `Real estate developer`), hours, photos, and NAP match the website footer and JSON-LD exactly.
