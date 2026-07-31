import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  output: 'standalone',
  transpilePackages: ['@financial-advisor/ui', '@financial-advisor/shared'],
};
export default nextConfig;
