export const siteConfig = {
  name: "Lamun UI",
  repository: "https://github.com/Notties/lamun-ui",
  license: "https://opensource.org/license/mit",
}

/**
 * The address people open the site at, without a slash at the end. Links for
 * search engines and link previews need all of it. Vercel says what it is;
 * elsewhere, set SITE_URL when building.
 */
export function resolveSiteUrl(env: Record<string, string | undefined>) {
  if (env.SITE_URL) {
    return env.SITE_URL.replace(/\/+$/, "")
  }
  if (env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
  }
  return "http://localhost:3000"
}

/**
 * next.config.ts writes it into the build, so the pages made later, when someone
 * first opens them, have the same one.
 */
export const siteUrl = process.env.SITE_URL ?? resolveSiteUrl({})
