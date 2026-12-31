import { StatusDot } from "@/components/arc/status-dot/status-dot"

export default function StatusDotSizesDemo() {
  return (
    <div className="flex items-center gap-6">
      <StatusDot status="online" size="sm" />
      <StatusDot status="online" size="md" />
      <StatusDot status="online" size="lg" />
      <StatusDot status="busy" showLabel={false} />
    </div>
  )
}
