/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.STATIC_EXPORT === 'true' ? { output: 'export' } : {}),
  env: {
    CONTACT_DRAFT_ONLY: String(
      process.env.STATIC_EXPORT === 'true' || !process.env.RESEND_API_KEY?.trim()
    ),
  },
  images: {
    unoptimized: true
  },
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true
  }
}

module.exports = nextConfig