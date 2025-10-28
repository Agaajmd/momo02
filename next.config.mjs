import bundleAnalyzer from '@next/bundle-analyzer'

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static Export
  output: 'export',
  // Use no trailing slash for canonical consistency
  trailingSlash: false,

  // Build checks
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },

  // Image settings
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy:
      "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; sandbox;",
  },

  // Compression
  compress: true,

  // Canonical redirects: enforce https and non-www domain, and map legacy URLs
  async redirects() {
    // Avoid redirects in development to prevent local loops
    if (process.env.NODE_ENV !== 'production') {
      return []
    }
    return [
      // Enforce https and non-www
      {
        source: '/:path*',
        has: [
          { type: 'host', value: 'www.momoflorist.com' },
        ],
        destination: 'https://momoflorist.com/:path*',
        permanent: true,
      },
  // If deployed on http, force https (depends on hosting headers)
  // Some static hosts won't run this, but safe to include for SSR envs
      {
        source: '/:path*',
        has: [
          { type: 'header', key: 'x-forwarded-proto', value: 'http' },
        ],
        destination: 'https://momoflorist.com/:path*',
        permanent: true,
      },

      // Legacy paths mapping (examples; extend as needed)
      { source: '/bunga-papan-mini&sterofoam/:path*', destination: '/bunga-papan-mini', permanent: true },
      { source: '/handbouquet/:path*', destination: '/hand-bouquet', permanent: true },
      { source: '/standing-flower/:path*', destination: '/bunga-standing', permanent: true },
      { source: '/meja-bunga/:path*', destination: '/bunga-meja', permanent: true },
  // Do not create self-redirects; causes redirect loops
    ]
  },

  // Experimental optimizations
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      'framer-motion',
      '@radix-ui/react-icons',
    ],
    webVitalsAttribution: ['CLS', 'LCP'],
    turbo: {
      rules: {
        '*.svg': {
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      },
    },
  },

  // Env for analyzer
  env: {
    ANALYZE: process.env.ANALYZE || 'false',
  },
}

export default withBundleAnalyzer(nextConfig)
