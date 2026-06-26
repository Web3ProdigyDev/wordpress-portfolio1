/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow images from your WordPress domain
    remotePatterns: [
      { protocol: 'http', hostname: 'localhost' },
      { protocol: 'https', hostname: '*.yourwordpressdomain.com' },
    ],
  },
};

module.exports = nextConfig;
