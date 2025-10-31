/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  images: {
    domains: ['media.licdn.com', 'avatars.githubusercontent.com'],
  },
}

module.exports = nextConfig

