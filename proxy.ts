import createMiddleware from "next-intl/middleware"

import { routing } from "@/i18n/routing"

// Sends an address without a language to one with it: "/theme" → "/th/theme".
export default createMiddleware(routing)

export const config = {
  // Every page. Not Next's own files, or files, which have a dot.
  matcher: "/((?!_next|_vercel|.*\\..*).*)",
}
