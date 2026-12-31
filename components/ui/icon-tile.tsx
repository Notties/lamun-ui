import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const iconTileVariants = cva(
  // A menu's row colours its icons itself, so the icon is told to wear the tile's colour.
  "inline-flex shrink-0 items-center justify-center rounded-(--radius-row) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-current",
  {
    variants: {
      tone: {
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
      size: {
        sm: "size-7 rounded-sm [&_svg:not([class*='size-'])]:size-4",
        default: "size-9 [&_svg:not([class*='size-'])]:size-4.5",
        lg: "size-10 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      tone: "gray",
      size: "default",
    },
  }
)

/**
 * An icon on a soft tile, so that kinds of things can be told apart at a
 * glance. It's decoration: what it stands for is always written beside it.
 */
function IconTile({
  tone = "gray",
  size = "default",
  className,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof iconTileVariants>) {
  return (
    <span
      aria-hidden="true"
      data-slot="icon-tile"
      data-tone={tone}
      data-size={size}
      className={cn(iconTileVariants({ tone, size }), className)}
      {...props}
    />
  )
}

export { IconTile, iconTileVariants }
