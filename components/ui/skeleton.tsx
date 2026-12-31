import { cn } from "cn"

// A slow, calm pulse down to half opacity, as in Arc.
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-skeleton rounded-md bg-secondary motion-reduce:animate-none", className)}
      {...props}
    />
  )
}

export { Skeleton }
