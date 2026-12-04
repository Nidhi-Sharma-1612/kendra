import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Admin-panel-edited images are stored as absolute URLs (so they also preview correctly
      // in the admin panel's own UI, on a different origin), pointing back at this same site.
      { protocol: "https", hostname: "kendra.weblaucher.com", pathname: "/**" },
      { protocol: "https", hostname: "agatlinburgcabin.com", pathname: "/**" },
    ],
  },
  // Keep links to the old WordPress site working (search engines, bookmarks, emails).
  async redirects() {
    return [
      { source: "/cabin", destination: "/cabins", permanent: true },
      { source: "/reservations", destination: "/policies", permanent: true },
      { source: "/reserve-now", destination: "/cabins", permanent: true },
      { source: "/reservation-request-form", destination: "/contact", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/contact-us/testimonials", destination: "/", permanent: true },
      // Gift certificates and Pay Now are discontinued (owner, Nov 2026).
      { source: "/gift-certificates", destination: "/", permanent: true },
      { source: "/pay-now", destination: "/", permanent: true },
      { source: "/packages", destination: "/specials", permanent: true },
    ];
  },
};

export default nextConfig;
