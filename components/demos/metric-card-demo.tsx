import { MetricCard } from "@/components/arc/metric-card/metric-card"

export default function MetricCardDemo() {
  return (
    <div className="grid w-full max-w-lg gap-3 sm:grid-cols-2">
      <MetricCard
        label="On-time delivery"
        value={96}
        suffix="%"
        context="Last 30 days"
        change="+2%"
      />
      <MetricCard label="Orders" value={1284} context="This month" change="+12%" />
    </div>
  )
}
