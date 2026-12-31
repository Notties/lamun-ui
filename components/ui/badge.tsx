import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const badgeVariants = cva(
  "group/badge inline-flex h-5.5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-current/18 px-2 text-xs font-medium whitespace-nowrap transition-[color,background-color,filter] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [a]:hover:brightness-95 [&>svg]:pointer-events-none [&>svg]:size-3.5!",
  {
    variants: {
      variant: {
        default: "border-border bg-muted text-muted-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        solid: "border-transparent bg-primary text-primary-foreground",
        // White on a selected row or command, which has the same tint: twice over, the words would be hard to read.
        info: "bg-info text-info-foreground in-data-[state=selected]:bg-card in-data-[selected=true]:bg-card",
        success:
          "bg-success text-success-foreground *:data-[slot=badge-dot]:bg-success-foreground",
        warning: "bg-warning text-warning-foreground",
        destructive: "bg-tag-red text-destructive",
        outline: "border-input text-muted-foreground [a]:hover:bg-accent",
        gray: "bg-tag-gray text-tag-gray-foreground",
        brown: "bg-tag-brown text-tag-brown-foreground",
        orange: "bg-tag-orange text-tag-orange-foreground",
        yellow: "bg-tag-yellow text-tag-yellow-foreground",
        green: "bg-tag-green text-tag-green-foreground",
        blue: "bg-tag-blue text-tag-blue-foreground",
        purple: "bg-tag-purple text-tag-purple-foreground",
        pink: "bg-tag-pink text-tag-pink-foreground",
        red: "bg-tag-red text-tag-red-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

function BadgeDot({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge-dot"
      aria-hidden="true"
      className={cn("size-1.5 shrink-0 rounded-full bg-current", className)}
      {...props}
    />
  )
}

/** How many there are, after a name in a tab or a button. It shows on the gray of a track as well as on white. */
function BadgeCount({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge-count"
      className={cn(
        "inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-foreground/6 px-1.5 text-xs font-medium text-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

export { Badge, BadgeCount, BadgeDot, badgeVariants }
