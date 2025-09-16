/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // ⚡ Ignores ESLint errors during build
    ignoreDuringBuilds: true,
  },
  typescript: {
    // ⚡ Ignores TypeScript errors during build
    ignoreBuildErrors: true,
  },
  // Optionally disable React strict mode (sometimes causes runtime issues)
  reactStrictMode: false,
};

module.exports = nextConfig;
