import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  /**
   * Dev only: Next blocks dev resources for cross-origin requests by
   * default, which breaks the app (no hydration at all) when the site is
   * opened from another device — e.g. a phone at http://192.168.0.105:3000.
   */
  allowedDevOrigins: ["192.168.0.105"],
  images: {
    // Allow any HTTPS image host used by equipment listings (e.g. ImageBB, Cloudinary, etc.)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
}

export default nextConfig
