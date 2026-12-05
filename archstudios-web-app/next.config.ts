import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: { agentFeedback: true },
};

export default nextConfig;
