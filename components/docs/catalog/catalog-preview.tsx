"use client"

import * as React from "react"
import { cn } from "cn"

import { drawnOnCard, type CatalogEntry } from "@/lib/docs/catalog"

// Components that open over the page, drawn open instead of as the button
// that opens them. The Theme page's overview has them.
const drawnOpen = new Set([
  "alert-dialog", "command", "dialog", "dropdown-menu", "popover", "sheet",
  "sonner", "tooltip",
])

/** How wide each size is drawn before it's scaled down to its card. */
const widths = { component: 420, block: 860 }

// The smallest a preview gets to fit the height of its card; past that, the
// card shows its top.
const MIN_SCALE = 0.55

const cache = new Map<string, React.LazyExoticComponent<React.ComponentType>>()

/** Each preview is its own chunk, loaded when its card comes near the view. */
function previewOf({ href, slug, demo }: CatalogEntry) {
  let Preview = cache.get(href)
  if (!Preview) {
    Preview = React.lazy(async () => {
      if (drawnOpen.has(slug)) {
        const { overlayCells } = await import("@/components/theme/showcase/overview/overlays")
        const { content } = overlayCells[slug]
        return { default: () => content }
      }
      return import(`@/components/demos/${demo}.tsx`)
    })
    cache.set(href, Preview)
  }
  return Preview
}

/**
 * A picture of an entry: the live demo, so it follows the theme, scaled to its
 * card and out of reach of the pointer, the keyboard and screen readers.
 */
function CatalogPreview({ entry }: { entry: CatalogEntry }) {
  const stageRef = React.useRef<HTMLDivElement>(null)
  const [near, setNear] = React.useState(false)

  React.useEffect(() => {
    const stage = stageRef.current
    if (!stage) {
      return
    }
    const observer = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (isIntersecting) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: "400px" }
    )
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={stageRef}
      inert
      aria-hidden="true"
      className={cn(
        "relative aspect-8/5 overflow-hidden rounded-lg [content-visibility:auto]",
        drawnOnCard.has(entry.slug) ? "ring-1 ring-border ring-inset" : "bg-muted"
      )}
    >
      {near && (
        <React.Suspense fallback={null}>
          <Fitted entry={entry} />
        </React.Suspense>
      )}
    </div>
  )
}

function Fitted({ entry }: { entry: CatalogEntry }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const width = widths[entry.size]
  const Preview = previewOf(entry)

  React.useLayoutEffect(() => {
    const content = ref.current
    const stage = content?.parentElement
    if (!content || !stage) {
      return
    }
    const fit = () => {
      const margin = entry.size === "component" ? 16 : 12
      const room = stage.clientHeight - 2 * margin
      const byWidth = (stage.clientWidth - 2 * margin) / width
      const scale = Math.min(byWidth, 1, Math.max(room / content.offsetHeight, MIN_SCALE))
      // Whole blocks keep the card's width instead.
      const used = entry.size === "component" ? scale : byWidth
      const top = Math.max(margin, (stage.clientHeight - content.offsetHeight * used) / 2)
      content.style.transform = `translate(-50%, ${top}px) scale(${used})`
      content.style.opacity = "1"
    }
    const observer = new ResizeObserver(fit)
    observer.observe(content)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [entry.size, width])

  return (
    <div
      ref={ref}
      style={{ width }}
      className="absolute top-0 left-1/2 flex origin-top flex-col items-center opacity-0 transition-opacity duration-200 motion-reduce:transition-none **:data-try-it:hidden"
    >
      {/* eslint-disable-next-line react-hooks/static-components -- cached per entry */}
      <Preview />
    </div>
  )
}

export { CatalogPreview }
