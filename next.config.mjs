/** @type {import('next').NextConfig} */
export default {
  // Keep the existing Render static site's publish directory.
  output: 'export',
  distDir: 'dist',
  images: { unoptimized: true },
  devIndicators: false,
  poweredByHeader: false,
  experimental: { webpackMemoryOptimizations: true, cpus: 2 },
}
