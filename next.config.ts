import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'imagedelivery.net',  // Example domain seen in a Farcaster `pfpUrl`
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
