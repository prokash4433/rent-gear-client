import type { NextConfig } from "next"

const nextConfig: NextConfig = {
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
