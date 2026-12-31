"use client"

import { cn } from "cn"
import { Collapsible as CollapsiblePrimitive } from "radix-ui"

function Collapsible({
  variant = "plain",
  className,
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Root> & {
  /** `row`: one of a list. Open, the row and what's in it are on one ground, so it's plain where it starts and ends. */
  variant?: "plain" | "row"
}) {
  return (
    <CollapsiblePrimitive.Root
      data-slot="collapsible"
      data-variant={variant}
      className={cn(
        // What's gray on a card is white on the ground, or it would be lost in it.
        variant === "row" &&
          "rounded-md transition-[background-color,margin] duration-(--acc-expand) ease-(--acc-ease) data-open:my-0.5 data-open:bg-muted data-open:*:[--muted:var(--card)] data-open:*:[--tag-gray:var(--card)] motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function CollapsibleTrigger({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>) {
  return (
    <CollapsiblePrimitive.CollapsibleTrigger
      data-slot="collapsible-trigger"
      {...props}
    />
  )
}

// transitions.dev's accordion (21): the content grows and shrinks with a fade
// on a 240ms spring, the same both ways (app/globals.css has the
// keyframes). Radix skips the animation for content that starts open, once its
// code is here: before that it isn't measured, and what the server wrote open
// stays open.
// flow-root keeps a child's margin inside the box that shrinks: an escaped
// margin would stay while the height closes, then jump away at the end.
function CollapsibleContent({
  className,
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>) {
  return (
    <CollapsiblePrimitive.CollapsibleContent
      data-slot="collapsible-content"
      className={cn(
        "flow-root data-open:animate-collapsible-open data-closed:animate-collapsible-close not-[[style*=collapsible-content-height]]:animate-none! motion-reduce:animate-none!",
        className
      )}
      {...props}
    />
  )
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
