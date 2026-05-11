/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { hostname: 'res.cloudinary.com' },
      { hostname: '**.higgsfield.ai' },
    ],
  },
};

module.exports = nextConfig;
