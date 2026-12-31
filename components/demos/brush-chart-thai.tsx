"use client"

import { BrushChart } from "@/components/arc/brush-chart/brush-chart"

const day = 24 * 60 * 60 * 1000
const start = Date.UTC(2026, 0, 1)
const sales = Array.from({ length: 280 }, (_, index) => ({
  date: start + index * day,
  value: Math.round(
    18000 + index * 45 + Math.sin(index / 6) * 3200 + Math.sin(index / 1.9) * 900
  ),
}))
const date = new Intl.DateTimeFormat("th-TH", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
})

export default function BrushChartThaiDemo() {
  return (
    <div className="w-full">
      <BrushChart
        data={sales}
        label="ยอดขายรายวัน"
        defaultRange={[sales[200].date, sales[279].date]}
        minSpan={14 * day}
        formatValue={(value) => `฿${value.toLocaleString("en-US")}`}
        formatTick={(value) => `${Math.round(value / 1000)}K`}
        formatDate={(value) => date.format(value)}
      />
    </div>
  )
}
