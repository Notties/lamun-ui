import { MetricCard } from "@/components/arc/metric-card/metric-card"

export default function MetricCardDownDemo() {
  return (
    <div className="grid w-full max-w-lg gap-3 sm:grid-cols-2">
      <MetricCard label="Returns" value={38} context="This month" change="-4%" />
      <MetricCard label="Open orders" value={112} context="Right now" />
    </div>
  )
}
