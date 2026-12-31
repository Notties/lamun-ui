"use client"

import { cn } from "cn"

import { useIsMac } from "@/hooks/use-is-mac"
import { keyLabel } from "@/lib/keys"

// A keycap: white, with a hairline border that is thicker at the bottom.
// Inside a tooltip it inverts; filled buttons restyle it (see Button).
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-[min(6px,var(--radius-sm))] border border-b-2 border-input bg-card px-1 font-sans text-2xs font-medium text-muted-foreground select-none [&_svg:not([class*='size-'])]:size-3",
        "in-data-[slot=tooltip-content]:border-background/25 in-data-[slot=tooltip-content]:bg-background/10 in-data-[slot=tooltip-content]:text-background/80",
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({
  keys,
  className,
  children,
  ...props
}: React.ComponentProps<"kbd"> & {
  /**
   * The keys of a shortcut, one keycap each. "mod" reads ⌘ on a Mac and Ctrl
   * elsewhere; "ctrl", "alt" and "shift" use the Mac symbols on a Mac.
   */
  keys?: string[]
}) {
  const isMac = useIsMac()

  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    >
      {keys
        ? keys.map((key, index) => <Kbd key={index}>{keyLabel(key, isMac)}</Kbd>)
        : children}
    </kbd>
  )
}

export { Kbd, KbdGroup }
