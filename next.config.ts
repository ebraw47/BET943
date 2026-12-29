import type { NextConfig } from "next";

/**
 * BET943 - Next.js Configuration
 */
const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  turbopack: {},
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bet943.cc",
      },
    ],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 320, 384],
    qualities: [75, 80, 90, 100],
  },

  async redirects() {
    return [
      // Previous GoGame URLs → BET943
      { source: "/download-gogame", destination: "/download-bet943", permanent: true },
      { source: "/deposit-money-in-gogame", destination: "/deposit-money-in-bet943", permanent: true },
      { source: "/withdraw-money-from-gogame", destination: "/withdraw-money-from-bet943", permanent: true },
      { source: "/gogame-for-pc", destination: "/bet943-for-pc", permanent: true },
      { source: "/blog/gogame-app-review-2026", destination: "/blog/bet943-app-review-2026", permanent: true },
      { source: "/blog/how-to-download-install-gogame-apk-pakistan", destination: "/download-bet943", permanent: true },
      { source: "/blog/create-gogame-account-and-login", destination: "/bet943-register", permanent: true },
      { source: "/blog/gogame-deposit-jazzcash-easypaisa-guide", destination: "/deposit-money-in-bet943", permanent: true },
      { source: "/blog/gogame-withdraw-money-guide", destination: "/withdraw-money-from-bet943", permanent: true },
      { source: "/blog/gogame-welcome-bonus-guide", destination: "/blog/bet943-bonus-vip-guide", permanent: true },
      { source: "/blog/is-gogame-safe-legal-pakistan", destination: "/blog/is-bet943-safe-legal-pakistan", permanent: true },
      { source: "/blog/how-to-use-gogame-app-pakistan-guide", destination: "/blog/how-to-use-bet943-app-pakistan-guide", permanent: true },
      // Older brand URLs
      { source: "/download-khelo786", destination: "/download-bet943", permanent: true },
      { source: "/deposit-money-in-khelo786", destination: "/deposit-money-in-bet943", permanent: true },
      { source: "/withdraw-money-from-khelo786", destination: "/withdraw-money-from-bet943", permanent: true },
      { source: "/khelo786-for-pc", destination: "/bet943-for-pc", permanent: true },
      { source: "/download-pk365", destination: "/download-bet943", permanent: true },
      { source: "/deposit-money-in-pk365", destination: "/deposit-money-in-bet943", permanent: true },
      { source: "/withdraw-money-from-pk365", destination: "/withdraw-money-from-bet943", permanent: true },
      { source: "/pk365-for-pc", destination: "/bet943-for-pc", permanent: true },
      { source: "/download-bn55", destination: "/download-bet943", permanent: true },
      { source: "/deposit-money-in-bn55", destination: "/deposit-money-in-bet943", permanent: true },
      { source: "/withdraw-money-from-bn55", destination: "/withdraw-money-from-bet943", permanent: true },
      { source: "/bn55-for-pc", destination: "/bet943-for-pc", permanent: true },
      { source: "/blog/how-to-download-install-khelo786-apk-pakistan", destination: "/download-bet943", permanent: true },
      { source: "/blog/create-khelo786-account-and-login", destination: "/bet943-register", permanent: true },
      { source: "/blog/khelo786-deposit-jazzcash-easypaisa-guide", destination: "/deposit-money-in-bet943", permanent: true },
      { source: "/blog/khelo786-withdraw-money-guide", destination: "/withdraw-money-from-bet943", permanent: true },
      { source: "/blog/khelo786-app-review-2026", destination: "/blog/bet943-app-review-2026", permanent: true },
      { source: "/blog/is-khelo786-safe-legal-pakistan", destination: "/blog/is-bet943-safe-legal-pakistan", permanent: true },
      { source: "/blog/khelo786-welcome-bonus-guide", destination: "/blog/bet943-bonus-vip-guide", permanent: true },
      { source: "/blog/how-to-use-khelo786-app-pakistan-guide", destination: "/blog/how-to-use-bet943-app-pakistan-guide", permanent: true },
      { source: "/blog/ways-to-earn-money-with-khelo786-2026", destination: "/blog/bet943-bonus-vip-guide", permanent: true },
      { source: "/blog/pk365-app-review-2026", destination: "/blog/bet943-app-review-2026", permanent: true },
      { source: "/blog/how-to-download-install-pk365-apk-pakistan", destination: "/download-bet943", permanent: true },
      { source: "/blog/create-pk365-account-and-login", destination: "/bet943-register", permanent: true },
      { source: "/blog/pk365-deposit-jazzcash-easypaisa-guide", destination: "/deposit-money-in-bet943", permanent: true },
      { source: "/blog/pk365-withdraw-money-guide", destination: "/withdraw-money-from-bet943", permanent: true },
      { source: "/blog/pk365-welcome-bonus-guide", destination: "/blog/bet943-bonus-vip-guide", permanent: true },
      { source: "/blog/is-pk365-safe-legal-pakistan", destination: "/blog/is-bet943-safe-legal-pakistan", permanent: true },
      { source: "/blog/how-to-use-pk365-app-pakistan-guide", destination: "/blog/how-to-use-bet943-app-pakistan-guide", permanent: true },
      { source: "/blog/ways-to-earn-money-with-pk365-2026", destination: "/blog/bet943-bonus-vip-guide", permanent: true },
      { source: "/blog/bn55-app-review-2026", destination: "/blog/bet943-app-review-2026", permanent: true },
      { source: "/blog/create-bn55-account-and-login", destination: "/bet943-register", permanent: true },
      { source: "/blog/is-bn55-safe-legal-pakistan", destination: "/blog/is-bet943-safe-legal-pakistan", permanent: true },
      { source: "/blog/bn55-bonuses-vip-guide", destination: "/blog/bet943-bonus-vip-guide", permanent: true },
    ];
  },

  async rewrites() {
    return [
      {
        source: "/.well-known/:path*",
        destination: "/.well-known/:path*",
      },
      // SEO / crawler aliases. Main map is sitemap-index.xml with two children.
      { source: "/sitemap_index.xml", destination: "/sitemap-index.xml" },
      { source: "/sitemap.xml", destination: "/index.xml" },
      { source: "/sitemap-image.xml", destination: "/image-sitemap.xml" },
      { source: "/image_sitemap.xml", destination: "/image-sitemap.xml" },
      { source: "/image-index.xml", destination: "/image-sitemap.xml" },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        source: "/css/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/favicon.ico",
        headers: [
          { key: "X-Robots-Tag", value: "noindex" },
          {
            key: "Cache-Control",
            value: "public, max-age=86400, must-revalidate",
          },
        ],
      },
      {
        source: "/favicon-16x16.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, must-revalidate",
          },
        ],
      },
      {
        source: "/favicon-32x32.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, must-revalidate",
          },
        ],
      },
      {
        source: "/apple-touch-icon.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, must-revalidate",
          },
        ],
      },
    ];
  },

  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
      config.target = ["web", "es2022"];
      config.resolve.alias = {
        ...config.resolve.alias,
        "../build/polyfills/polyfill-module": false,
        "next/dist/build/polyfills/polyfill-module": false,
      };
    }
    return config;
  },

  experimental: {
    optimizeCss: true,
    inlineCss: true,
    scrollRestoration: true,
    optimizePackageImports: ["react-icons"],
  },

  modularizeImports: {
    "react-icons": {
      transform: "react-icons/{{member}}",
    },
  },
};

export default nextConfig;
