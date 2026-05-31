import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-XSS-Protection", value: "0" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: blob: https://*.guestybookings.com https://*.guesty.com https://*.muscache.com https://primary.jwwb.nl https://*.jwwb.nl https://images.unsplash.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "connect-src 'self' https://*.guestybookings.com https://fonts.googleapis.com https://fonts.gstatic.com wss: ws:",
      "frame-src 'self' https://*.guestybookings.com https://www.youtube.com https://player.vimeo.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "media-src 'self' https://*.vimeocdn.com",
    ].join("; "),
  },
];

const cacheHeaders = [
  {
    key: "Cache-Control",
    value: "public, max-age=31536000, immutable",
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  transpilePackages: [
    "@dnd-kit/abstract",
    "@dnd-kit/core",
    "@dnd-kit/dom",
    "@dnd-kit/geometry",
    "@dnd-kit/react",
    "@dnd-kit/sortable",
    "@dnd-kit/state",
    "@dnd-kit/utilities",
  ],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.guestybookings.com" },
      { protocol: "https", hostname: "**.guesty.com" },
      { protocol: "https", hostname: "**.muscache.com" },
      { protocol: "https", hostname: "primary.jwwb.nl" },
      { protocol: "https", hostname: "**.jwwb.nl" },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/(.*)\\.(ico|png|jpg|jpeg|gif|svg|webp|avif|woff|woff2)",
        headers: cacheHeaders,
      },
    ];
  },
};

export default nextConfig;
