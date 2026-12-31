import { describe, expect, test } from "bun:test"

import { resolveSiteUrl } from "@/lib/site"

describe("the site's address", () => {
  test("is SITE_URL before what Vercel says, without a slash at the end", () => {
    const vercel = { VERCEL_PROJECT_PRODUCTION_URL: "lamun.example.com" }

    expect(resolveSiteUrl({ ...vercel, SITE_URL: "https://example.com/" })).toBe("https://example.com")
    expect(resolveSiteUrl(vercel)).toBe("https://lamun.example.com")
    expect(resolveSiteUrl({})).toBe("http://localhost:3000")
  })
})
