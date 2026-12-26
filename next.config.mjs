/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  env: {
    NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH || '',
  },
  output: 'export',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // 루트 레이아웃이 둘이라 404는 app/global-not-found.tsx가 html까지 직접 그린다.
  experimental: {
    globalNotFound: true,
  },
}

export default nextConfig
