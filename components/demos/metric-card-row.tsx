import { MetricCard } from "@/components/arc/metric-card/metric-card"

export default function MetricCardRowDemo() {
  return (
    <div className="@container w-full">
      <div className="grid grid-cols-2 gap-3 @2xl:grid-cols-4">
        <MetricCard
          label="ยอดขาย (฿)"
          value={548}
          suffix="K"
          context="เดือนนี้"
          change="+8%"
        />
        <MetricCard label="ออร์เดอร์" value={1284} context="เดือนนี้" change="+12%" />
        <MetricCard label="ยอดต่อบิล (฿)" value={427} context="เดือนนี้" change="-3%" />
        <MetricCard label="ลูกค้าใหม่" value={96} context="เดือนนี้" />
      </div>
    </div>
  )
}
