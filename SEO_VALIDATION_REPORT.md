# SEO Validation Report — Build & Runtime Checks

**Repository:** `c:\Project\promise-assets\promise-holding-properties`  
**Date:** 2026-12-29

---

## 1. TypeScript, ESLint & Production Build

| Check | Command | Result |
| :--- | :--- | :--- |
| TypeScript | `npx tsc --noEmit` | **Passed** (`exit 0`) |
| Next.js ESLint + Production Build | `npm run build` | **Passed** (`Compiled successfully in 5.1s`, `Generating static pages (20/20)`, `exit 0`) |

---

## 2. Production Server Endpoint & HTML Validation (`next start -p 3099`, `User-Agent: SEOmator/8.1.0`)

### Crawl Endpoints
- `GET /robots.txt` → **HTTP `200`** — Contains `User-Agent: *`, `Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`, `ChatGPT-User`, `Disallow` for private/demo routes, `Host: https://promiseassets.com`, and `Sitemap: https://promiseassets.com/sitemap.xml`.
- `GET /sitemap.xml` → **HTTP `200`** (`4,938` bytes) — Valid XML listing `26` URLs (`12` static routes + `3` active projects + `1` resort details page + `7` plots + `3` insights articles).
- `GET /llms.txt` → **HTTP `200`** (`2,022` bytes) — Serves structured Markdown overview.

### Security Headers Verified on `/`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(self)`
- `Cross-Origin-Opener-Policy: same-origin-allow-popups`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `Content-Security-Policy` present (`frame-ancestors 'self'`, YouTube embeds, `spider.promiseassets.com`, local dev ports permitted).

### Rendered HTML Structure Across Routes (`next start`)
| Route | HTTP | Response Time | `<title>` in `<head>` / `<body>` | Canonical | OG / Twitter | JSON-LD Scripts | First Heading / `<h1>` Count | `<nav>` Count | `noindex` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | 200 | 145ms | 1 / 0 | 1 | 1 / 1 | 1 | `H1` / 1 | 2 | False |
| `/services` | 200 | 17ms | 1 / 0 | 1 | 1 / 1 | 3 | `H1` / 1 | 3 | False |
| `/project` | 200 | 37ms | 1 / 0 | 1 | 1 / 1 | 2 | `H1` / 1 | 2 | False |
| `/project/promise-haven-city-7238` | 200 | 28ms | 1 / 0 | 1 | 1 / 1 | 2 | `H1` / 1 | 2 | False |
| `/project/the-promise-resort-44891` | 200 | 21ms | 1 / 0 | 1 | 1 / 1 | 2 | `H1` / 1 | 2 | False |
| `/insights` | 200 | 7ms | 1 / 0 | 1 | 1 / 1 | 2 | `H1` / 1 | 2 | False |
| `/insights/gated-community-vs-standalone-flats-the-honest-truth-for-dhaka-families` | 200 | 51ms | 1 / 0 | 1 | 1 / 1 | 2 | `H1` / 1 | 3 | False |
| `/about` | 200 | 9ms | 1 / 0 | 1 | 1 / 1 | 2 | `H1` / 1 | 2 | False |
| `/career` | 200 | 10ms | 1 / 0 | 1 | 1 / 1 | 2 | `H1` / 1 | 2 | False |
| `/contact` | 200 | 5ms | 1 / 0 | 1 | 1 / 1 | 2 | `H1` / 1 | 2 | False |
| `/login` | 200 | 5ms | 1 / 0 | 1 | 1 / 1 | 1 | `H2` / 0 | 2 | **True** |
| `/not-a-real-page-xyz` | **404** | 10ms | 1 / 0 | 1 | 1 / 1 | 1 | `H1` / 1 | 2 | **True** |

### JSON-LD Parsing Validation
Parsed all `<script type="application/ld+json">` payloads via `ConvertFrom-Json`:
- `Organization+RealEstateAgent`, `WebSite` — **Valid JSON-LD**
- `BreadcrumbList` — **Valid JSON-LD**
- `FAQPage` — **Valid JSON-LD**

---

## 3. Baseline vs. Post-Deploy SEOmator Scope
- **Pre-change live baseline (`https://promiseassets.com`)**: `crawl = 86/100 (Grade B)`, `cwv/mobile = 83/100 (Grade B)`.
- **Post-deploy SEOmator CLI re-audit**: Pending deployment of `promise-holding-properties` to `https://promiseassets.com` and Cloudflare rule updates documented in [SEO_REMAINING_TASKS.md](file:///c:/Project/promise-assets/promise-holding-properties/SEO_REMAINING_TASKS.md).
