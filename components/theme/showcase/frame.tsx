import { cn } from "cn"

// A window-like box for the theme showcases. It is a size container, so the
// screens inside adapt with container queries (@2xl:, @3xl:) to its width
// rather than the viewport's.
function ShowcaseFrame({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "@container relative flex h-[560px] overflow-hidden rounded-xl bg-background text-foreground ring-1 ring-border",
        className
      )}
      {...props}
    />
  )
}

export { ShowcaseFrame }
