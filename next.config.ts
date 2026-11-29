import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'ac.goit.global', pathname: '/**' },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
