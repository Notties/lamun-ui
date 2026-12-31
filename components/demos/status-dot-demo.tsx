import { StatusDot } from "@/components/arc/status-dot/status-dot"

export default function StatusDotDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <StatusDot status="online" label="Operational" />
      <StatusDot status="degraded" />
      <StatusDot status="away" />
      <StatusDot status="offline" />
    </div>
  )
}
