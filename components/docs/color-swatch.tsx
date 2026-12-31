"use client"

import * as React from "react"
import { cn } from "cn"

// Re-read when the theme changes; it writes its variables onto <html>.
function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["style"],
  })
  return () => observer.disconnect()
}

// The CSS minifier rewrites colors (#ffffff → #fff, rgba() → #rrggbbaa), so
// normalize them back into the notation used in app/globals.css.
function formatColor(value: string) {
  const hex = value.toLowerCase()

  if (/^#[0-9a-f]{3}$/.test(hex)) {
    return `#${[...hex.slice(1)].map((char) => char + char).join("")}`.toUpperCase()
  }
  if (/^#[0-9a-f]{6}$/.test(hex)) {
    return hex.toUpperCase()
  }
  if (/^#[0-9a-f]{8}$/.test(hex)) {
    const [r, g, b, a] = [1, 3, 5, 7].map((i) =>
      parseInt(hex.slice(i, i + 2), 16)
    )
    return `rgba(${r}, ${g}, ${b}, ${Math.round((a / 255) * 100) / 100})`
  }
  return value
}

// Reads the live value from the stylesheet so app/globals.css stays the only
// place where colors are defined.
function useTokenValue(token: string) {
  return React.useSyncExternalStore(
    subscribe,
    () =>
      getComputedStyle(document.documentElement)
        .getPropertyValue(`--${token}`)
        .trim(),
    () => ""
  )
}

function ColorSwatch({
  token,
  usage,
  kind = "fill",
  className,
}: {
  token: string
  usage?: string
  kind?: "fill" | "text"
  className?: string
}) {
  const value = useTokenValue(token)

  return (
    <div className={cn("flex min-w-0 items-center gap-3", className)}>
      <div
        className="flex size-11 shrink-0 items-center justify-center rounded-lg ring-1 ring-foreground/8 ring-inset"
        style={kind === "fill" ? { background: `var(--${token})` } : undefined}
      >
        {kind === "text" && (
          <span
            className="text-lg font-medium"
            style={{ color: `var(--${token})` }}
          >
            Aa
          </span>
        )}
      </div>
      <div className="min-w-0 text-xs leading-relaxed">
        <div className="truncate text-sm font-medium text-foreground">
          {token}
        </div>
        <div className="truncate font-mono text-muted-foreground">
          {value ? formatColor(value) : " "}
        </div>
        {usage && <div className="text-muted-foreground">{usage}</div>}
      </div>
    </div>
  )
}

function SwatchGrid({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("grid gap-x-6 gap-y-5 sm:grid-cols-2", className)}
      {...props}
    />
  )
}

export { ColorSwatch, SwatchGrid }
