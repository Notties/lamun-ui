"use client"

import * as React from "react"
import { cn } from "cn"
import { Switch as SwitchPrimitive } from "radix-ui"

import { useFieldDescribedBy } from "@/components/ui/field"

const track =
  "group/switch relative inline-flex shrink-0 items-center rounded-full border-3 border-transparent transition-colors duration-(--toggle-track) [--toggle-travel:calc(var(--spacing)*6_-_6px)] data-[size=sm]:[--toggle-travel:calc(var(--spacing)*5_-_6px)] data-[size=default]:h-6 data-[size=default]:w-10.5 data-[size=sm]:h-4.5 data-[size=sm]:w-8 data-checked:bg-primary data-unchecked:bg-switch-background"

const thumb =
  "pointer-events-none block rounded-full bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.07),0_1px_2px_rgba(0,0,0,0.14),0_2px_6px_rgba(0,0,0,0.06)] ring-0 group-data-[size=default]/switch:size-4.5 group-data-[size=sm]/switch:size-3 data-unchecked:translate-x-0 data-checked:translate-x-(--toggle-travel) group-data-[animate=true]/switch:data-checked:animate-toggle-on group-data-[animate=true]/switch:data-unchecked:animate-toggle-off motion-reduce:animate-none!"

// Arc's switch: the thumb slides on a spring that settles without a bounce
// while the track crossfades. It moves only after someone flips the switch,
// never on page load.
function Switch({
  className,
  size = "default",
  onCheckedChange,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
}) {
  const describedBy = useFieldDescribedBy(props["aria-describedby"])
  const [flipped, setFlipped] = React.useState(false)

  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      data-animate={flipped || undefined}
      onCheckedChange={(checked) => {
        setFlipped(true)
        onCheckedChange?.(checked)
      }}
      className={cn(
        track,
        "peer after:absolute after:-inset-x-1 after:-inset-y-3 aria-invalid:ring-2 aria-invalid:ring-destructive/30 enabled:data-unchecked:hover:bg-[color-mix(in_oklch,var(--switch-background),var(--foreground)_4.5%)] data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
      aria-describedby={describedBy}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={thumb}
      />
    </SwitchPrimitive.Root>
  )
}

/** How a switch looks, for something that is the control itself, such as an item of a menu. */
function SwitchMark({ checked, size = "sm", className }: { checked: boolean; size?: "sm" | "default"; className?: string }) {
  const [first] = React.useState(checked)
  const [flipped, setFlipped] = React.useState(false)
  if (!flipped && checked !== first) setFlipped(true)
  const state = checked ? "checked" : "unchecked"
  return (
    <span aria-hidden data-slot="switch-mark" data-size={size} data-state={state} data-animate={flipped || undefined} className={cn(track, className)}>
      <span data-state={state} className={thumb} />
    </span>
  )
}

export { Switch, SwitchMark }
