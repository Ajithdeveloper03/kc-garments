/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/kc-garments',
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  transpilePackages: ['framer-motion'],
};

module.exports = nextConfig;
