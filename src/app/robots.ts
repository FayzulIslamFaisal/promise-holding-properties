import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const DISALLOW_PATHS = [
  "/api/",
  "/dashboard",
  "/customer",
  "/login",
  "/agent-list",
  "/all-related-projects",
  "/land-project/demo",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW_PATHS,
      },
      {
        userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot", "PerplexityBot", "ChatGPT-User"],
        allow: "/",
        disallow: DISALLOW_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
