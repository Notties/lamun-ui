"use client"

import * as React from "react"
import { cn } from "cn"

import { useFieldDescribedBy } from "@/components/ui/field"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  const describedBy = useFieldDescribedBy(props["aria-describedby"])

  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-27.5 w-full rounded-md border border-input bg-input-background px-3 py-3 text-base transition-[color,border-color] duration-(--press-dur) outline-none placeholder:text-muted-foreground enabled:not-aria-invalid:not-focus-visible:hover:border-foreground focus-visible:border-ring disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 aria-invalid:border-destructive md:text-sm",
        className
      )}
      {...props}
      aria-describedby={describedBy}
    />
  )
}

export { Textarea }
