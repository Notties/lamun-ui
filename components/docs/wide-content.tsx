import { cn } from "cn"

// Breaks out of the docs' text column, for previews that need the room: up to
// 75rem, or what the page has between the sidebars less its padding. The
// column is 48rem with 2.5rem on both sides (43rem of text). A whole screen
// gets up to 90rem and most of the padding too.
function WideContent({
  size = "default",
  className,
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "screen" }) {
  return (
    <div
      className={cn(
        size === "screen"
          ? "mx-[min(0px,calc((43rem-min(100cqw-2.5rem,90rem))/2))]"
          : "mx-[min(0px,calc((43rem-min(100cqw-5rem,75rem))/2))]",
        className
      )}
      {...props}
    />
  )
}

export { WideContent }
