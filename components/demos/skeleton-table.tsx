import { Skeleton } from "@/components/ui/skeleton"

const widths = ["w-28", "w-36", "w-24", "w-32"]

export default function SkeletonTableDemo() {
  return (
    <div
      role="status"
      aria-label="Loading customers"
      className="w-full max-w-md divide-y rounded-lg bg-card ring-1 ring-border"
    >
      {widths.map((width) => (
        <div key={width} className="flex h-12 items-center gap-3 px-4">
          <Skeleton className="size-6 rounded-full" />
          <Skeleton className={`h-3.5 ${width}`} />
          <Skeleton className="ml-auto h-3.5 w-14" />
        </div>
      ))}
    </div>
  )
}
