"use client"

import * as React from "react"

const cache = new Map<string, React.LazyExoticComponent<React.ComponentType>>()

function demoOf(name: string) {
  let Loaded = cache.get(name)
  if (!Loaded) {
    Loaded = React.lazy(() => import(`@/components/demos/${name}.tsx`))
    cache.set(name, Loaded)
  }
  return Loaded
}

/**
 * A demo by its file name in components/demos. Each is a file of its own to the
 * browser too, so a page brings only the ones it shows. They're in the page's
 * HTML, and each starts working by itself as its file arrives.
 */
function Demo({ name }: { name: string }) {
  const Loaded = demoOf(name)

  return (
    <React.Suspense fallback={null}>
      {/* eslint-disable-next-line react-hooks/static-components -- cached by name */}
      <Loaded />
    </React.Suspense>
  )
}

export { Demo }
