"use client"

import * as React from "react"
import { cn } from "cn"
import { Tooltip as TooltipPrimitive } from "radix-ui"

// transitions.dev's tooltip (17): wait 80ms (--tt-delay) so a passing pointer
// doesn't open it, fade and scale in, and hide at once. Moving to the next
// trigger while one shows opens it without the wait or the fade-in (Radix's
// instant-open), the closest these per-trigger tooltips get to one that
// travels between triggers.
function TooltipProvider({
  delayDuration = 80,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({
  onFocus,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      // A menu or a sheet that's closed with the mouse gives the focus back to
      // its button. That isn't asking what the button is (components/focus-mode.tsx).
      onFocus={(event) => {
        onFocus?.(event)
        if (document.documentElement.dataset.input === "pointer") event.preventDefault()
      }}
      {...props}
    />
  )
}

function TooltipContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "relative z-50 inline-flex w-fit max-w-xs origin-(--radix-tooltip-content-transform-origin) items-center gap-1.5 rounded-[min(var(--radius-md),12px)] bg-foreground px-3 py-1.5 text-xs text-background shadow-popover pop-surface has-data-[slot=kbd]:pr-1.5 data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-(--tt-scale) data-[state=delayed-open]:animation-duration-(--tt-in-dur) data-[state=delayed-open]:ease-(--tt-in-ease) data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-(--tt-scale) data-closed:animation-duration-(--tt-out-dur) data-closed:ease-(--tt-out-ease) motion-reduce:animate-none!",
          className
        )}
        {...props}
      >
        {children}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
