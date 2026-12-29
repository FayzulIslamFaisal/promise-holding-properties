# SEO Remaining Tasks & External Blockers

The items below require **Cloudflare dashboard access, server/hosting configuration, CMS admin edits, or third-party account actions** outside the `promise-holding-properties` repository:

---

## 1. Cloudflare & DNS / Edge Configuration (Required Before Re-Auditing Production)

1. **Enforce HTTPS & Canonical `www` → non-`www` Redirect**
   - *Baseline finding:* `http://promiseassets.com/` and `https://www.promiseassets.com/` both respond `200` without `301` redirecting to `https://promiseassets.com/`.
   - *Action:* Enable Cloudflare **Always Use HTTPS** and add a Single Redirect Rule (`www.promiseassets.com/*` → `https://promiseassets.com/$1`, status `301`).

2. **Disable Cloudflare Managed `robots.txt` Override & Email Address Obfuscation**
   - *Baseline finding:* Cloudflare injects `# content signals` into `/robots.txt` and rewrites `info@promiseassets.com` links into `/cdn-cgi/l/email-protection` (which returns `404` / `noindex` when crawled).
   - *Action:* Disable Cloudflare's **Robots.txt Content Signals** override (or verify it merges cleanly without stripping `src/app/robots.ts`'s `User-agent:` and `Sitemap:` lines) and turn off **Email Address Obfuscation** under Scrape Shield so crawlers see standard `mailto:info@promiseassets.com` links without broken `/cdn-cgi/` links.

3. **Verify Security Headers & Compression at Edge**
   - Ensure Cloudflare does not strip or duplicate `X-Frame-Options` / `HSTS` / `CSP` headers emitted by `next.config.ts`.

---

## 2. Backend / CMS Content & Media Improvements

1. **Populate Backend Website Settings (`/api/settings`)**
   - Currently `/api/settings` returns `null` for `site_name`, `site_email`, `site_address`, `site_logo`, `seo_settings.meta_title`, `seo_settings.meta_description`, and `"admin"` for `site_phone`. The frontend safely falls back to verified defaults, but updating CMS settings will keep admin-managed SEO metadata consistent.

2. **Optimize Oversized Source Images (`>200KB`) & Social `og:image` Aspect Ratios (`1200×630`)**
   - Several CMS-uploaded banners/project thumbnails (`s-blob-v1-image-h29ggxttxuu.6861.jpg`, `1.1358.png`, `About.5214.png`, plot banners `1000×513`) exceed `100KB–300KB` or have wide aspect ratios (`3.84:1`, `3.99:1`) instead of `1200×630` (`1.91:1`) for social previews. Compress large CMS uploads and upload `1200×630` social share images where desired.

3. **Expand Project & Landing Page Editorial Content (`content-word-count`)**
   - `/project`, `/landowner`, `/contact`, and `/project/promise-heights-76597` currently have sparse body word counts (`<100` words depending on CMS data). Add verified project descriptions, floor/plot specifications, and location context in the backend CMS without inventing claims.

4. **Video Captions (`a11y-video-captions`)**
   - Enable captions/subtitles on YouTube video `fM98yvsfH04` inside YouTube Studio.

5. **Fix Placeholder Contact String in Terms & Conditions (`src/app/(root)/terms-conditions/page.tsx`)**
   - Line 117 currently contains template text (`legal@yourrealestate.com` / `(555) 123-4567`). Replace with Promise Assets Limited's approved legal contact email/phone once confirmed by the business owner.

6. **Verify Light-Mode Gold-on-White Text Contrast (`a11y-color-contrast`)**
   - Global CSS `--primary` (`#c5a04b` / `oklch(72.95% 0.110 85.13)`) used on small light-background text/badges has `< 4.5:1` contrast in `axe-core`. Consider introducing a `--primary-text` darker gold token (e.g., `#8b6c2e`) for small light-mode text while keeping `--primary` for dark surfaces and fills.

---

## 3. Search Console, Analytics & Off-Page Actions

1. **Google Search Console & Bing Webmaster Tools**
   - Verify `https://promiseassets.com` domain property and submit `https://promiseassets.com/sitemap.xml`.
2. **Google Analytics 4 & Conversion Events**
   - Add GA4 Measurement ID (via approved environment variable / `@next/third-parties/google`) and track key inquiry events (`book_site_visit_submit`, `contact_form_submit`, `landowner_inquiry_submit`).
3. **Off-Page & Local Authority (Actionable Opportunities)**
   - Claim/audit **Google Business Profile** for the Dhaka office (`Khaja Super Market, Kallyanpur, Mirpur Road, Dhaka-1207`) using consistent NAP (`+880 9647 444 444`).
   - Pursue legitimate citations & PR on REHAB directories, Bangladesh business directories, real estate portals, and verified Google customer reviews.

---

## 4. Post-Deployment Verification

After deploying these repository changes to `https://promiseassets.com` and updating Cloudflare settings:
```bash
seomator audit https://promiseassets.com --crawl -m 50 --format llm
seomator audit https://promiseassets.com --cwv --mobile --format llm
seomator compare promiseassets.com
```
