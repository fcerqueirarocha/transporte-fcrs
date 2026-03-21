import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  experimental: {
    // React Compiler: disabled (as per requirements)
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
    ],
  },
  // Turbopack optimization
  serverExternalPackages: ["@prisma/client", "prisma"],
}

export default nextConfig
