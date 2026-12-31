import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,opacity,scale] duration-(--press-dur) ease-smooth-out select-none not-aria-[haspopup]:not-data-[state]:active:scale-(--press-scale) disabled:pointer-events-none disabled:opacity-52 motion-reduce:transition-none motion-reduce:active:scale-100 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      // On the colored variants, icons take the button's text color, even ones
      // that bring their own (a gray Spinner would vanish on the accent), and
      // keycaps turn translucent.
      // Open (aria-expanded) shows on a button that opened a menu or dialog. A
      // Collapsible's would stay lit for as long as its content is there.
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary-hover aria-[haspopup]:aria-expanded:bg-primary-hover [&_svg]:text-current [&_[data-slot=kbd]]:border-primary-foreground/30 [&_[data-slot=kbd]]:bg-primary-foreground/15 [&_[data-slot=kbd]]:text-primary-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_6%)] aria-[haspopup]:aria-expanded:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_6%)] disabled:bg-muted disabled:text-faint-foreground disabled:opacity-100",
        outline:
          "border-control bg-card text-foreground hover:border-control-hover-border hover:bg-control-hover aria-[haspopup]:aria-expanded:border-input aria-[haspopup]:aria-expanded:bg-muted disabled:bg-muted disabled:text-faint-foreground disabled:opacity-100",
        ghost:
          "text-soft-foreground hover:bg-control-hover hover:text-foreground aria-[haspopup]:aria-expanded:bg-control-hover aria-[haspopup]:aria-expanded:text-foreground disabled:text-faint-foreground disabled:opacity-100",
        destructive:
          "border-control bg-card text-destructive hover:border-control-hover-border hover:bg-control-hover aria-[haspopup]:aria-expanded:border-input aria-[haspopup]:aria-expanded:bg-muted disabled:bg-muted disabled:text-[color-mix(in_oklab,var(--destructive)_55%,var(--muted))] disabled:opacity-100 [&_svg]:text-current",
        link: "text-link underline-offset-4 hover:underline",
      },
      // On touch screens (pointer: coarse) controls grow to 40–48px; with a
      // mouse they keep their size. xs and icon-xs only grow their target.
      size: {
        default:
          "h-9.5 pointer-coarse:h-11 gap-2 px-4 has-data-[icon=inline-end]:pr-3.5 has-data-[icon=inline-start]:pl-3.5",
        // xs and icon-xs are the 24px minimum target (WCAG 2.5.8); on touch an
        // invisible margin takes it to 40px.
        xs: "relative h-6 gap-1 rounded-sm px-2 text-xs after:absolute after:inset-0 pointer-coarse:after:-inset-y-2 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-8 pointer-coarse:h-10 gap-1.5 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        lg: "h-10.5 pointer-coarse:h-12 gap-2 px-4.5 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        icon: "size-9.5 pointer-coarse:size-11",
        "icon-xs": "relative size-6 rounded-sm after:absolute after:inset-0 pointer-coarse:after:-inset-2 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm": "size-8 pointer-coarse:size-10",
        "icon-lg": "size-10.5 pointer-coarse:size-12 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
