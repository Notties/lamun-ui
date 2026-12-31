import { StatusDot } from "@/components/arc/status-dot/status-dot"

export default function StatusDotShapesDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <StatusDot status="live" label="Live" tone="danger" shape="ring" pulse />
      <StatusDot status="syncing" label="Syncing" tone="info" shape="bar" />
      <StatusDot status="sleep" label="Asleep" tone="neutral" shape="moon" />
      <StatusDot status="hold" label="On hold" tone="warning" shape="diamond" />
    </div>
  )
}
