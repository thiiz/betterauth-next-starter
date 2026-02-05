import type { NextConfig } from 'next';

// Define the base Next.js configuration
const baseConfig: NextConfig = {
  images: {},
  transpilePackages: ['geist'],
  // Turbopack is now the default in Next.js 16
  turbopack: {
    // Enable file system caching for faster rebuilds
    resolveExtensions: ['.tsx', '.ts', '.jsx', '.js', '.json']
  }
};

let configWithPlugins = baseConfig;

const nextConfig = configWithPlugins;
export default nextConfig;
