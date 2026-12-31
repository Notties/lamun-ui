import { Skeleton } from "@/components/ui/skeleton"

const widths = ["w-2/3", "w-1/2", "w-3/4", "w-2/5"]

export default function SkeletonDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-1 rounded-lg bg-sidebar p-2">
      <Skeleton className="mb-2 h-3 w-16" />
      {widths.map((width) => (
        <div key={width} className="flex h-7.5 items-center gap-2 px-2">
          <Skeleton className="size-5 rounded-sm" />
          <Skeleton className={`h-3.5 ${width}`} />
        </div>
      ))}
    </div>
  )
}
