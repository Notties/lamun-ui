"use client"

import * as React from "react"
import { cn } from "cn"

import { useFieldDescribedBy } from "@/components/ui/field"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  const describedBy = useFieldDescribedBy(props["aria-describedby"])

  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-9.5 pointer-coarse:h-11 w-full min-w-0 rounded-md border border-input bg-input-background px-3 py-1 text-base transition-[color,border-color] duration-(--press-dur) outline-none file:inline-flex file:h-5 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground enabled:not-aria-invalid:not-focus-visible:hover:border-faint-foreground focus-visible:border-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-50 aria-invalid:border-destructive md:text-sm",
        className
      )}
      {...props}
      aria-describedby={describedBy}
    />
  )
}

export { Input }
