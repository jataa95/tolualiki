import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Bypass the Vercel image optimiser: every image in /public is already
  // pre-sized WebP (a full size plus a -sm thumbnail), served as-is.
  images: { unoptimized: true },
};

export default nextConfig;
