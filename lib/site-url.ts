/**
 * Public address of the live site, without a trailing slash.
 *
 * Vercel and Netlify both provide the production domain automatically. Set
 * NEXT_PUBLIC_SITE_URL only to override it.
 */
function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }

  if (process.env.NETLIFY && process.env.URL) {
    return process.env.URL
  }

  return "http://localhost:3000"
}

export const siteUrl = resolveSiteUrl().replace(/\/+$/, "")
