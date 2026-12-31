"use client"

import * as React from "react"
import { cn } from "cn"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { useFieldDescribedBy } from "@/components/ui/field"

const checkboxBox =
  "group/checkbox relative flex shrink-0 items-center justify-center rounded-[min(5px,var(--radius-sm))] border border-input bg-card transition-[color,background-color,border-color,scale] duration-(--check-box) ease-(--check-ease) motion-reduce:transition-none data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground"

/** The check, and the dash of a mixed box. A menu's checkbox items draw the same one. */
function CheckboxMark() {
  return (
    <svg
      viewBox="0 0 10.1668 10.1668"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-2.5 text-current"
    >
      <path
        d="M1 5.52L3.92 9.17L9.17 1"
        className="[stroke-dasharray:15] [stroke-dashoffset:15] transition-[stroke-dashoffset] duration-(--check-uncheck) ease-(--check-ease) group-data-[state=checked]/checkbox:[stroke-dashoffset:0] group-data-[state=checked]/checkbox:duration-(--check-draw) group-data-[state=checked]/checkbox:delay-(--check-delay) motion-reduce:transition-none"
      />
      <path
        d="M1.5 5.08H8.67"
        className="opacity-0 transition-opacity duration-(--check-uncheck) ease-(--check-ease) group-data-[state=indeterminate]/checkbox:opacity-100 motion-reduce:transition-none"
      />
    </svg>
  )
}

// transitions.dev's checkbox check (25): the box fills over 140ms, then the
// check draws itself over 240ms (stroke-dashoffset); unchecking erases it in
// 140ms. The indicator stays mounted so an uncheck mid-draw reverses cleanly.
// The path is 14.4 long, so the dash is 15. A mixed box shows a dash instead.
function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  const describedBy = useFieldDescribedBy(props["aria-describedby"])

  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        checkboxBox,
        "peer size-4.5 pointer-coarse:size-5 group-has-disabled/field:opacity-50 after:absolute after:-inset-x-3 after:-inset-y-2 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 enabled:data-[state=unchecked]:hover:border-muted-foreground enabled:active:scale-95",
        className
      )}
      {...props}
      aria-describedby={describedBy}
    >
      <CheckboxPrimitive.Indicator
        forceMount
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current"
      >
        <CheckboxMark />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox, CheckboxMark, checkboxBox }
