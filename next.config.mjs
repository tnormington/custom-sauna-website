/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Device sizes for responsive images (srcset)
    // Matches our Tailwind breakpoints for consistency
    deviceSizes: [475, 640, 768, 1024, 1280, 1536, 1920],

    // Icon/thumbnail sizes for smaller images
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],

    // Allowed external image domains
    // Add production CDN and common image services
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        pathname: '/**',
      },
    ],

    // Modern image formats for better compression
    formats: ['image/avif', 'image/webp'],

    // Minimum cache TTL in seconds (24 hours)
    minimumCacheTTL: 86400,

    // Disable dangerous SVG allowance by default
    dangerouslyAllowSVG: false,
  },
};

export default nextConfig;
