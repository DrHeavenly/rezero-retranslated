import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["subset-font"],
  experimental: {
    // The stylesheet is small enough to travel in the page, saving a round trip before first paint.
    inlineCss: true,
    // Pages only change on a deploy, so keep the ones already loaded for the whole visit.
    staleTimes: { static: 3600 },
  },
};

export default nextConfig;
