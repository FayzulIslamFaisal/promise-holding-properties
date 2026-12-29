# Production Deployment & Cloudflare Readiness Checklist

**Repository:** `FayzulIslamFaisal/promise-holding-properties`  
**Target Domain:** `https://promiseassets.com`  
**Date:** 2026-12-29  

> [!IMPORTANT]
> No production deployment command or Cloudflare dashboard modification was executed in this task. Execute deployment and edge updates only after explicit approval.

---

## 1. GitHub Branch & Merge Readiness (Phase 4)

| Item | Verified Status |
| :--- | :--- |
| Current Branch | `main` (`9f3586f` on `origin/main` + local Phase 2 fixes staged/ready on `main`) |
| Merge Conflict Check (`origin/main` vs `origin/dev`) | `git merge-tree --write-tree origin/main origin/dev` exited `0` (zero merge conflicts) |
| GitHub Actions CI | No `.github/workflows/` directory in repository; local checks (`npm run test:seo`, `npx tsc --noEmit`, `npm run build`) all pass cleanly |
| Merge / PR Note | Because commit `9f3586f` was previously pushed directly to `main`, there is no separate SEO feature branch (`PR #8` was the last merged PR on Dec 6). Do not force-push or merge without user confirmation. |

---

## 2. Production Deployment Readiness Checklist (Phase 5)

### Environment Variables
Verify these exact variables are configured in the production hosting environment (matching `.env.example` / `.env.local` keys):
- `NEXT_PUBLIC_API_BASE_URL=https://spider.promiseassets.com/api`
- `NEXTAUTH_URL=https://promiseassets.com`
- `NEXTAUTH_SECRET=<strong-production-secret>`
- `NEXT_PUBLIC_AUTH_COOKIE_NAME=php_token`
- `NEXT_PUBLIC_GOOGLE_CLIENT_ID=<if-used>`

### API & Backend Connectivity
- Confirm production server can reach `https://spider.promiseassets.com/api/settings`, `/api/projects`, `/api/header-banners`, `/api/blogs?per_page=100`, `/api/our-services`, `/api/faqs`, `/api/choose-services`, and `/api/how-it-works` over TLS with HTTP 200.

### Next.js Build Output & ISR Behavior
- `.next` production build passed cleanly (`20/20` static pages, `0` TS/ESLint errors).
- Static/ISR routes (`/about`, `/services`, `/insights`, `/career`, `/contact`, `/landowner`, `/privacy-policy`, `/terms-conditions`, `/_not-found`) regenerate every **300s** (`revalidate = 300`); `/sitemap.xml` regenerates every **3600s** (`1h`).
- Note: CMS edits in `spider.promiseassets.com` take up to 5 minutes (`300s`) to appear on ISR routes and up to 1 hour (`3600s`) in `/sitemap.xml`.

### Sitemap & Dynamic Routes
- `/sitemap.xml` dynamically fetches projects, project plots, and paginated blogs via `Promise.allSettled` and safely falls back to the 10 verified static routes if an upstream API fails.

### CSP Resource Compatibility
- `Content-Security-Policy` in `next.config.ts` scopes `http://127.0.0.1:8000`, `http://localhost:8000`, and `'unsafe-eval'` strictly to `NODE_ENV !== "production"`; production CSP permits only:
  - Scripts: `'self'`, `'unsafe-inline'`, `https://www.youtube.com`, `https://www.gstatic.com`, `https://static.cloudflareinsights.com`
  - Styles/Fonts: `https://fonts.googleapis.com`, `https://fonts.gstatic.com`
  - Images: `'self'`, `data:`, `blob:`, `https:` (covers `spider.promiseassets.com`, `images.unsplash.com`, OpenStreetMap `https://{s}.tile.openstreetmap.org`)
  - API/Connect: `'self'`, `https://spider.promiseassets.com`, `https://www.youtube.com`, `https://cloudflareinsights.com`
  - Frames: `'self'`, `https://www.youtube.com`, `https://www.youtube-nocookie.com`
- If Google Analytics 4 (`gtag.js` / GTM) is later enabled, add `https://www.googletagmanager.com` to `script-src` and `https://www.google-analytics.com` to `connect-src`/`img-src`.

### Redirect Compatibility & Rollback Procedure
- Verify the upstream proxy/Node server passes `Host` cleanly without stripping Next.js security headers or redirecting `/robots.txt` / `/sitemap.xml`.
- **Rollback Procedure:**
  1. Re-deploy the previous known-good commit (`fe61886`) or release artifact in the hosting platform.
  2. Or revert only the SEO commits (`git revert <head>..9f3586f`), run `npm run build`, and restart the Next.js server.

---

## 3. Cloudflare Configuration Guide (Phase 6 — Pending Cloudflare Access)

> [!NOTE]
> Cloudflare dashboard access is not available in this workspace. All 6 steps below are manual configuration steps for the Cloudflare administrator for zone **`promiseassets.com`**.

1. **Enable Always Use HTTPS**
   - **Dashboard Path:** `SSL/TLS` → `Edge Certificates` → **Always Use HTTPS** → Toggle **On**.
   - Verifies `http://promiseassets.com/*` returns `301` → `https://promiseassets.com/*`.

2. **301 Redirect `www.promiseassets.com` → `https://promiseassets.com`**
   - **Dashboard Path:** `Rules` → `Redirect Rules` → **Create rule**.
   - **When incoming requests match:** `Hostname` `equals` `www.promiseassets.com`.
   - **Then (URL Redirect):**
     - Type: `Dynamic`
     - Expression: `concat("https://promiseassets.com", http.request.uri.path)` (plus query string if needed: check "Preserve query string")
     - Status code: `301`.

3. **Disable/Verify Cloudflare Managed `robots.txt` Override**
   - **Dashboard Path:** `Security` → `Bots` / `AI Crawl Control` (or `Scrape Shield` → managed `robots.txt` / **Content Signals** setting).
   - Ensure Cloudflare is **NOT** overwriting or replacing origin `/robots.txt` with managed `# content signals` comments lacking `User-agent:` and `Sitemap:`. After deploying, test `curl -i https://promiseassets.com/robots.txt` to confirm `User-Agent: *` and `Sitemap: https://promiseassets.com/sitemap.xml` are served verbatim.

4. **Disable Email Address Obfuscation**
   - **Dashboard Path:** `Scrape Shield` → **Email Address Obfuscation** → Toggle **Off**.
   - Prevents Cloudflare from rewriting `mailto:info@promiseassets.com` into `/cdn-cgi/l/email-protection` links that return `404` / `noindex` to SEO crawlers.

5. **Verify CSP, HSTS & Security Headers**
   - **Dashboard Path:** `SSL/TLS` → `Edge Certificates` → **HTTP Strict Transport Security (HSTS)** (ensure it does not conflict with `next.config.ts`'s `Strict-Transport-Security` header) and `Rules` → `Transform Rules` → **Modify Response Header** (confirm no rule strips `Content-Security-Policy` or `X-Frame-Options`).

6. **Verify Brotli / Gzip Compression**
   - **Dashboard Path:** `Speed` → `Optimization` → `Content Optimization` → **Brotli** → Toggle **On** (Gzip fallback remains automatic for older clients).
