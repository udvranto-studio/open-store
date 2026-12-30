import type { NextConfig } from 'next';

const config: NextConfig = {
  // Writes finished HTML to out/. No server is needed to host it.
  output: 'export',
  reactStrictMode: true,
};

export default config;
