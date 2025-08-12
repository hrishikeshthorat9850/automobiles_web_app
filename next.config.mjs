/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'randomuser.me',
        pathname: '/**',
      },
      {
        protocol: "https",
        hostname: "source.unsplash.com",
        pathname: "/random/**",
      },
      {
        protocol: 'https',
        hostname: '**', // ✅ Allow any HTTPS image
      },
    ],
  },
};

export default nextConfig;
