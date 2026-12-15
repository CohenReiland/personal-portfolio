import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Stops creation of an AGENTS.md file.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
