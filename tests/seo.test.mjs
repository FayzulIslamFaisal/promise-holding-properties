import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import {
  SITE_URL,
  SITE_NAME,
  buildMetadata,
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildBreadcrumbSchema,
  buildArticleSchema,
  buildFaqSchema,
  normalizeCanonicalPath,
  toAbsoluteUrl,
} from "../src/lib/seo.ts";
import robots from "../src/app/robots.ts";

const rootDir = path.resolve(import.meta.dirname, "..");
const readProjectFile = (relPath) =>
  fs.readFileSync(path.join(rootDir, relPath), "utf8");

describe("SEO utilities (src/lib/seo.ts)", () => {
  it("normalizes canonical paths without trailing slashes", () => {
    assert.equal(normalizeCanonicalPath("/"), "/");
    assert.equal(normalizeCanonicalPath("/services/"), "/services");
    assert.equal(normalizeCanonicalPath("about/"), "/about");
  });

  it("resolves relative and absolute OG URLs cleanly", () => {
    assert.equal(
      toAbsoluteUrl("/assets/images/banners/About.png"),
      `${SITE_URL}/assets/images/banners/About.png`
    );
    assert.equal(
      toAbsoluteUrl("https://spider.promiseassets.com/media/test.jpg"),
      "https://spider.promiseassets.com/media/test.jpg"
    );
    assert.ok(toAbsoluteUrl(null).startsWith(SITE_URL));
  });

  it("builds self-referencing canonical, OG, Twitter, and robots metadata", () => {
    const meta = buildMetadata({
      title: "Services",
      description: "Real estate services description",
      path: "/services/",
      image: "/assets/images/banners/Services.png",
    });

    assert.equal(meta.alternates?.canonical, `${SITE_URL}/services`);
    assert.deepEqual(meta.robots, { index: true, follow: true });
    assert.equal(meta.openGraph?.url, `${SITE_URL}/services`);
    assert.equal(meta.twitter?.card, "summary_large_image");
  });

  it("sets noindex, nofollow when noIndex=true", () => {
    const meta = buildMetadata({
      title: "Private Portal",
      description: "Private portal page",
      path: "/login",
      noIndex: true,
    });

    assert.deepEqual(meta.robots, { index: false, follow: false });
  });

  it("generates valid Organization, WebSite (without unimplemented SearchAction), BreadcrumbList, Article, and FAQPage schemas", () => {
    const org = buildOrganizationSchema();
    assert.equal(org.name, SITE_NAME);
    assert.equal(org.url, SITE_URL);
    assert.deepEqual(org["@type"], ["Organization", "RealEstateAgent"]);

    const webSite = buildWebSiteSchema();
    assert.equal(webSite["@type"], "WebSite");
    assert.equal("potentialAction" in webSite, false);

    const breadcrumbs = buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Projects", path: "/project/" },
    ]);
    assert.equal(breadcrumbs.itemListElement.length, 2);
    assert.equal(breadcrumbs.itemListElement[1].item, `${SITE_URL}/project`);

    const article = buildArticleSchema(
      {
        id: 1,
        title: "Sample Article",
        slug: "sample-article",
        short_description: "Summary",
        description: "<p>Body</p>",
        card_image: "/assets/images/banners/media-banner.jpg",
        banner: "/assets/images/banners/media-banner.jpg",
        banner_type: "image",
        tags: "investment",
        view_count: 5,
        created_at: "2026-06-06T04:48:20.000000Z",
      },
      "sample-article"
    );
    assert.equal(article["@type"], "Article");
    assert.equal(article.mainEntityOfPage["@id"], `${SITE_URL}/insights/sample-article`);

    const faq = buildFaqSchema([{ question: "Q1?", answer: "A1." }]);
    assert.equal(faq["@type"], "FAQPage");
    assert.equal(faq.mainEntity.length, 1);
  });
});

describe("Robots & Sitemap regression checks", () => {
  it("applies identical disallow paths to both wildcard and named crawlers", () => {
    const config = robots();
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules];
    assert.equal(rules.length, 2);

    const wildcardRule = rules[0];
    const namedCrawlerRule = rules[1];
    assert.deepEqual(namedCrawlerRule.disallow, wildcardRule.disallow);

    for (const restricted of [
      "/api/",
      "/dashboard",
      "/customer",
      "/login",
    ]) {
      assert.ok(
        wildcardRule.disallow?.includes(restricted),
        `Missing disallow rule for ${restricted}`
      );
    }

    for (const noIndexCrawlable of [
      "/agent-list",
      "/all-related-projects",
      "/land-project/demo",
    ]) {
      assert.equal(
        wildcardRule.disallow?.includes(noIndexCrawlable),
        false,
        `${noIndexCrawlable} must remain crawlable so Googlebot can read noindex metadata`
      );
    }

    assert.equal(config.sitemap, `${SITE_URL}/sitemap.xml`);
  });

  it("keeps localhost permissions and unsafe-eval out of production CSP", () => {
    const nextConfigSource = readProjectFile("next.config.ts");
    assert.ok(
      nextConfigSource.includes('process.env.NODE_ENV !== "production"'),
      "next.config.ts must gate dev-only CSP origins and unsafe-eval on non-production mode"
    );
  });

  it("does not leak RootLayout canonical onto 404 or fallback error routes", () => {
    const layoutSource = readProjectFile("src/app/layout.tsx");
    assert.equal(
      /alternates\s*:\s*\{/.test(layoutSource),
      false,
      "RootLayout must not set alternates.canonical because it leaks onto 404 and child fallback routes"
    );

    const homeSource = readProjectFile("src/app/(root)/page.tsx");
    assert.ok(
      homeSource.includes('path: "/"'),
      "Homepage must explicitly configure canonical path '/'"
    );
  });

  it("keeps non-canonical aliases and boilerplate template pages out of sitemap.ts", () => {
    const sitemapSource = readProjectFile("src/app/sitemap.ts");
    assert.equal(sitemapSource.includes("/agent-list"), false);
    assert.equal(sitemapSource.includes("/all-related-projects"), false);
    assert.equal(
      sitemapSource.includes("/project/${project.slug}/details"),
      false
    );
  });

  it("enforces noIndex on private/boilerplate routes and catch error metadata", () => {
    const mustNoIndexRoutes = [
      "src/app/(root)/login/page.tsx",
      "src/app/(root)/customer/page.tsx",
      "src/app/(customer)/dashboard/page.tsx",
      "src/app/(root)/agent-list/page.tsx",
      "src/app/(root)/all-related-projects/page.tsx",
      "src/app/(root)/insights/[slug]/page.tsx",
      "src/app/(root)/project/[slug]/page.tsx",
      "src/app/(root)/project/[slug]/details/page.tsx",
      "src/app/(root)/project/[slug]/plot/[plotSlug]/page.tsx",
      "src/app/(root)/land-project/[slug]/page.tsx",
    ];

    for (const filePath of mustNoIndexRoutes) {
      const content = readProjectFile(filePath);
      assert.ok(
        content.includes("noIndex: true"),
        `Expected noIndex: true in ${filePath}`
      );
    }

    const landProjectSource = readProjectFile(
      "src/app/(root)/land-project/[slug]/page.tsx"
    );
    assert.ok(
      landProjectSource.includes("notFound()"),
      "land-project/[slug] must invoke notFound() for invalid slugs"
    );
  });

  it("renders Services FAQ answers in SSR DOM even when accordion items are collapsed", () => {
    const servicesClientSource = readProjectFile(
      "src/components/services/ServicesPageClient.tsx"
    );
    assert.ok(servicesClientSource.includes("hidden={!isOpen}"));
    assert.ok(servicesClientSource.includes("hidden={isExtraCollapsed}"));
  });
});
