// Base URL untuk metadata, sitemap, dan robots.
// Vercel mengisi VERCEL_PROJECT_PRODUCTION_URL otomatis (domain produksi).
// Domain custom: set NEXT_PUBLIC_SITE_URL di dashboard Vercel.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3100');
