/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@easypeasy/shared'],
  images: {
    unoptimized: true,
  },
  async rewrites() {
    const target = (process.env.API_SERVER_URL || 'http://127.0.0.1:4000/api').replace(/\/$/, '');
    return [
      {
        source: '/backend-api/:path*',
        destination: `${target}/:path*`,
      },
    ];
  },
};

export default nextConfig;
