import { Skeleton } from "@/components/ui/skeleton"

export default function SkeletonChartDemo() {
  return (
    <div
      role="status"
      aria-label="Loading the chart"
      className="flex w-full max-w-sm flex-col gap-4 rounded-lg bg-card p-4 ring-1 ring-border"
    >
      <div className="flex justify-between">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-14" />
      </div>
      <div className="flex h-28 items-end gap-2">
        {["h-1/2", "h-3/4", "h-2/5", "h-full", "h-3/5", "h-4/5", "h-1/3"].map(
          (height) => (
            <Skeleton key={height} className={`flex-1 rounded-sm ${height}`} />
          )
        )}
      </div>
    </div>
  )
}
