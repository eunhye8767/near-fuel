import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  sassOptions: {
    loadPaths: ['src/styles'],
  },
};

export default nextConfig;
