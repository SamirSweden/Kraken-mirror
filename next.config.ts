import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    experimental: { goRoutes: true },
    assetPrefix: '/checklist',


  images: {
      domains: ['images.ctfassets.net', 'coin-images.coingecko.com','ethereum.org'],
  }
};

export default nextConfig;