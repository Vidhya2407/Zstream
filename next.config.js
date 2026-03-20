const path = require('path');

module.exports = {
  reactStrictMode: true,
  outputFileTracingRoot: path.resolve(__dirname),
  async redirects() {
    return [
      {
        source: '/shorts',
        destination: '/minis',
        permanent: true,
      },
      {
        source: '/videos',
        destination: '/movies',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'pixabay.com',
        port: '',
        pathname: '/**',
      }
    ],
  },
};
