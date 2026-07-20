import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    globalNotFound: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "delishop.s3-ap-southeast-1.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;
