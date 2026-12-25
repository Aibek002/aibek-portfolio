/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site has two root layouts (Russian and /[lang]), so the 404 page is separate.
  experimental: {
    globalNotFound: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
