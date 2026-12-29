# SEO Validation Report — Build, Regression Tests & Runtime Verification

**Repository:** `c:\Project\promise-assets\promise-holding-properties`  
**Date:** 2026-12-29  
**Verified Build State:** Post-Phase-2 fixes (on `main`)

---

## 1. Automated Tests, TypeScript & Production Build

| Check | Command | Observed Result |
| :--- | :--- | :--- |
| SEO Regression Suite | `npm run test:seo` | **PASS** — `11/11` tests passed (`0` failed, `0` skipped, `2` suites) |
| TypeScript Check | `npx tsc --noEmit` | **PASS** — `exit 0` |
| ESLint + Production Build | `npm run build` | **PASS** — `Compiled successfully in 12.9s`, `Linting and checking validity of types`, `Generating static pages (20/20)`, `exit 0` |

---

## 2. Production Server Runtime Verification (`npx next start -p 3099`)

Tested directly against the compiled production server with `User-Agent: SEOmator/8.1.0` and browser UA `Mozilla/5.0`:

### Crawl & AI Endpoints
- `GET /robots.txt` → **HTTP `200`** (`Allow: /`, `Disallow: /api/, /dashboard, /customer, /login`)
  - Both `User-Agent: *` and `User-Agent: Googlebot / Bingbot / OAI-SearchBot / PerplexityBot / ChatGPT-User` consistently disallow private/API routes while keeping `noindex` routes (`/agent-list`, `/all-related-projects`, `/land-project/demo*`) crawlable so crawlers can read `<meta name="robots" content="noindex, nofollow">`.
  - Declares `Host: https://promiseassets.com` and `Sitemap: https://promiseassets.com/sitemap.xml`.
- `GET /sitemap.xml` → **HTTP `200`** (`23` canonical URLs verified directly against live backend `/api/projects`, `/api/project-plots/*`, and `/api/blogs?per_page=100`; all `23` return HTTP `200` with `noindex=false`, `bodyTitle=0`, `h1Count=1`).
- `GET /llms.txt` → **HTTP `200`** (`2,022` bytes)

### Route-by-Route Rendered HTML & Schema Validation

| Route | HTTP | `ms` | `<title>` Head / Body | Canonical | Desc Len | OG / TW | `noindex` | H1 Count / First H | `<nav>` Count | JSON-LD Valid (Schemas) |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `/` | 200 | 115 | 59ch / 0 | `https://promiseassets.com` | 162 | true / true | False | 1 / H1 | 2 | Valid (`Organization+RealEstateAgent`, `WebSite`) |
| `/services` | 200 | 12 | 52ch / 0 | `https://promiseassets.com/services` | 154 | true / true | False | 1 / H1 | 3 | Valid (`Org`, `WebSite`, `BreadcrumbList`, `FAQPage`; `faqInDom=true`) |
| `/project` | 200 | 27 | 55ch / 0 | `https://promiseassets.com/project` | 151 | true / true | False | 1 / H1 | 2 | Valid (`Org`, `WebSite`, `BreadcrumbList`) |
| `/project/promise-haven-city-7238` | 200 | 25 | 66ch / 0 | `.../project/promise-haven-city-7238` | 140 | true / true | False | 1 / H1 | 2 | Valid (`Org`, `WebSite`, `BreadcrumbList`) |
| `/project/promise-heights-76597` | 200 | 19 | 63ch / 0 | `.../project/promise-heights-76597` | 146 | true / true | False | 1 / H1 | 2 | Valid (`Org`, `WebSite`, `BreadcrumbList`) |
| `/project/the-promise-resort-44891` | 200 | 18 | 66ch / 0 | `.../project/the-promise-resort-44891` | 167 | true / true | False | 1 / H1 | 2 | Valid (`Org`, `WebSite`, `BreadcrumbList`) |
| `/project/the-promise-resort-44891/details` | 200 | 17 | 66ch / 0 | `.../project/the-promise-resort-44891` | 167 | true / true | False | 1 / H1 | 2 | Valid (`Org`, `WebSite`, `BreadcrumbList`) |
| `/project/promise-haven-city-7238/plot/promise-haven-city-10` | 200 | 491 | 66ch / 0 | `.../plot/promise-haven-city-10` | 145 | true / true | False | 1 / H1 | 2 | Valid (`Org`, `WebSite`, `BreadcrumbList`) |
| `/insights` | 200 | 12 | 57ch / 0 | `https://promiseassets.com/insights` | 144 | true / true | False | 1 / H1 | 2 | Valid (`Org`, `WebSite`, `BreadcrumbList`) |
| `/insights/gated-community-vs-standalone-flats-the-honest-truth-for-dhaka-families` | 200 | 27 | 77ch / 0 | `.../gated-community-vs-standalone-flats-...` | 157 | true / true | False | 1 / H1 | 3 | Valid (`Org`, `WebSite`, `BreadcrumbList`, `Article`) |
| `/about` | 200 | 11 | 45ch / 0 | `https://promiseassets.com/about` | 141 | true / true | False | 1 / H1 | 2 | Valid (`Org`, `WebSite`, `BreadcrumbList`) |
| `/career` | 200 | 7 | 50ch / 0 | `https://promiseassets.com/career` | 137 | true / true | False | 1 / H1 | 2 | Valid (`Org`, `WebSite`, `BreadcrumbList`) |
| `/contact` | 200 | 6 | 47ch / 0 | `https://promiseassets.com/contact` | 136 | true / true | False | 1 / H1 | 2 | Valid (`Org`, `WebSite`, `BreadcrumbList`) |
| `/landowner` | 200 | 5 | 52ch / 0 | `https://promiseassets.com/landowner` | 138 | true / true | False | 1 / H1 | 2 | Valid (`Org`, `WebSite`, `BreadcrumbList`) |
| `/login` | 200 | 5 | 31ch / 0 | `https://promiseassets.com/login` | 105 | true / true | **True** | 0 / H2 | 2 | Valid (`Org`, `WebSite`) |
| `/dashboard` | 200 | 5 | 35ch / 0 | `https://promiseassets.com/dashboard` | 80 | true / true | **True** | 0 / H2 | 2 | Valid (`Org`, `WebSite`) |
| `/customer` | 200 | 5 | 40ch / 0 | `https://promiseassets.com/customer` | 90 | true / true | **True** | 1 / H1 | 2 | Valid (`Org`, `WebSite`) |
| `/agent-list` | 200 | 7 | 47ch / 0 | `https://promiseassets.com/agent-list` | 146 | true / true | **True** | 1 / H1 | 2 | Valid (`Org`, `WebSite`) |
| `/all-related-projects` | 200 | 6 | 49ch / 0 | `https://promiseassets.com/all-related-projects` | 139 | true / true | **True** | 1 / H1 | 2 | Valid (`Org`, `WebSite`) |
| `/land-project/demo` | 200 | 23 | 50ch / 0 | `https://promiseassets.com/land-project/demo` | 65 | true / true | **True** | 1 / H1 | 2 | Valid (`Org`, `WebSite`) |
| `/insights/does-not-exist-slug` | **404** | 266 | 59ch / 0 | `NONE` | 162 | true / true | **True** | 0 / H- | 0 | N/A |
| `/land-project/does-not-exist-slug` | **404** | 161 | 59ch / 0 | `NONE` | 162 | true / true | **True** | 0 / H- | 0 | N/A |
| `/not-a-real-page-xyz` | **404** | 7 | 59ch / 0 | `NONE` | 162 | true / true | **True** | 1 / H1 | 2 | Valid (`Org`, `WebSite`) |

### Additional Browser & Security Checks
- **`User-Agent: Mozilla/5.0` on `/project/promise-haven-city-7238`:** `BROWSER_UA_DYN_TITLE_IN_HEAD = true`
- **Security Headers on `/`:**
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(self)`
  - `Cross-Origin-Opener-Policy: same-origin-allow-popups`
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
  - `Content-Security-Policy`: present and tested in production mode (`next start`) in Chromium across `/`, `/services`, and `/land-project/demo-map` with `0` CSP violations and `0` console errors; `localhost`/`127.0.0.1` origins and `'unsafe-eval'` are omitted in production.

---

## 3. Comparison vs. Prior `SEO_VALIDATION_REPORT.md`

- Prior report listed `26` sitemap URLs (including non-canonical `/the-promise-resort-44891/details` and dummy `/agent-list`, `/all-related-projects`) and reported a canonical tag present on `/not-a-real-page-xyz` (`Canonical: 1`).
- Updated verification confirms `/sitemap.xml` now serves `23` clean canonical URLs, `/not-a-real-page-xyz` and invalid dynamic slugs (`/insights/does-not-exist-slug`, `/land-project/does-not-exist-slug`) return HTTP `404` with `noindex=true` and `canon="NONE"`, and `/services` FAQ answers render directly in initial SSR HTML (`faqInDom=true`).
- **Live production audit (`https://promiseassets.com`) remains PENDING deployment.** Local verification does not replace live SEOmator checks after deploy.
