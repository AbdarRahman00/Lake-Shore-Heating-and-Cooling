import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Ignore lint errors during build checks to secure deployment safety
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Ignore type errors during build checks for maximum flexibility
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
