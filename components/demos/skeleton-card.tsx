import { Skeleton } from "@/components/ui/skeleton"

export default function SkeletonCardDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4 rounded-xl bg-card p-4 ring-1 ring-border">
      <Skeleton className="aspect-video w-full" />
      <div className="flex items-center gap-3">
        <Skeleton className="size-9 rounded-full" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-3.5 w-2/3" />
          <Skeleton className="h-3 w-1/3" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
      </div>
    </div>
  )
}
