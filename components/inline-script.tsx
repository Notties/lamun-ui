"use client"

/**
 * A script that runs while the page loads, before the first paint (the pattern
 * from Next's "Preventing flash before hydration" guide). In the browser, such
 * as when the language changes, React renders a script without running it and
 * warns about that, so there it's plain text.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
