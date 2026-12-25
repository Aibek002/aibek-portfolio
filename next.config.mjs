/** @type {import('next').NextConfig} */
const nextConfig = {
  // The root layout is app/[lang], so addresses outside it need their own 404 page.
  experimental: {
    globalNotFound: true,
  },
  // Every page lives under a language prefix; Russian is the default one.
  async redirects() {
    return [
      { source: '/', destination: '/ru', permanent: true },
      { source: '/:page(services|projects|blog|resume)', destination: '/ru/:page', permanent: true },
    ]
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
