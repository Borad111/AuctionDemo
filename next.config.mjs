/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  productionBrowserSourceMaps: true, // Yeh important hai
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Yeh add karo
  compiler: {
    reactRemoveProperties: process.env.NODE_ENV === 'production' ? true : false,
  },
}

export default nextConfig;