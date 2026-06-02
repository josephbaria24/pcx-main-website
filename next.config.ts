import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Preserve existing generated UI files during migration.
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
