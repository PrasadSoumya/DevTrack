const apiOrigin = process.env.DEVTRACK_API_ORIGIN || 'http://localhost:4000';

const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: new URL('/api/:path*', apiOrigin).href,
      },
    ];
  },
};

export default nextConfig;
