import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  htmlLimitedBots:
    /Googlebot|Bingbot|BingPreview|Mediapartners-Google|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|OAI-SearchBot|GPTBot|ChatGPT-User|PerplexityBot|ClaudeBot|Claude-Web|Google-Extended|SEOmator/i,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "http",
        hostname: "promise-assets-backend.test",
      },
      {
        protocol: "https",
        hostname: "promise-assets-backend.test",
      },
      {
        protocol: "https",
        hostname: "spider.promiseassets.com",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
      },
    ],
  },
  async headers() {
    const isDev = process.env.NODE_ENV !== "production";
    const devScriptEval = isDev ? " 'unsafe-eval'" : "";
    const devLocalOrigins = isDev ? " http://127.0.0.1:8000 http://localhost:8000" : "";
    const devWsOrigins = isDev ? " ws://localhost:3000 ws://127.0.0.1:3000" : "";

    const csp = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${devScriptEval} https://www.youtube.com https://www.gstatic.com https://static.cloudflareinsights.com`,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      `img-src 'self' data: blob: https:${devLocalOrigins}`,
      "font-src 'self' data: https://fonts.gstatic.com",
      `connect-src 'self' https://spider.promiseassets.com https://www.youtube.com https://cloudflareinsights.com${devLocalOrigins}${devWsOrigins}`,
      "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; ");

    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
    ];
  },
  async rewrites() {
    const apiBaseUrl = (
      process.env.NEXT_PUBLIC_API_BASE_URL || "https://spider.promiseassets.com/api"
    ).replace(/\/$/, "");

    return [
      {
        source: '/api/proxy/:path*',
        destination: `${apiBaseUrl}/:path*`,
      },
    ]
  },
};

export default nextConfig;
