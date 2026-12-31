import { Spinner } from "@/components/ui/spinner"

export default function SpinnerUseDemo() {
  return (
    <div
      role="status"
      className="flex h-40 w-full max-w-sm flex-col items-center justify-center gap-3 rounded-xl bg-card text-sm text-muted-foreground ring-1 ring-border"
    >
      <Spinner className="size-5" />
      Loading report
    </div>
  )
}
