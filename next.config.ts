import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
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
