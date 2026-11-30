import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/(.*)", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }] },
    ];
  },
  async redirects() {
    // Add 301s here, e.g. { source: "/old-page", destination: "/services", permanent: true }
    return [];
  },
};
export default config;
