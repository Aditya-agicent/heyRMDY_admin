import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ["*"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "heyrmdy-dev.s3.us-east-2.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;
