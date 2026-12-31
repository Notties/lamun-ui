"use client"

import * as React from "react"

/**
 * Draws what's in it once it's about to be scrolled to, for a long part far
 * down a page. Until then `className` keeps its place, so give it a height.
 */
function WhenNear({ className, children }: { className: string; children: React.ReactNode }) {
  const place = React.useRef<HTMLDivElement>(null)
  const [near, setNear] = React.useState(false)

  React.useEffect(() => {
    if (!place.current) {
      return
    }
    const observer = new IntersectionObserver(
      ([{ isIntersecting }]) => isIntersecting && setNear(true),
      { rootMargin: "800px" }
    )
    observer.observe(place.current)
    return () => observer.disconnect()
  }, [])

  const waiting = <div ref={place} className={className} />

  return near ? <React.Suspense fallback={waiting}>{children}</React.Suspense> : waiting
}

export { WhenNear }
