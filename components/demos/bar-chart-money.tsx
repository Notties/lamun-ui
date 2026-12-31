"use client"

import { BarChart } from "@/components/arc/bar-chart/bar-chart"

const months = [
  { key: "jan", label: "January", axisLabel: "Jan", value: 182000 },
  { key: "feb", label: "February", axisLabel: "Feb", value: 164000 },
  { key: "mar", label: "March", axisLabel: "Mar", value: 221000 },
  { key: "apr", label: "April", axisLabel: "Apr", value: 198000 },
]

export default function BarChartMoneyDemo() {
  return (
    <div className="w-full max-w-md">
      <BarChart
        data={months}
        label="Sales"
        period="January to April 2026"
        categoryLabel="Month"
        valueLabel="Total sales"
        averageLabel="Monthly average"
        showAverage={false}
        height={140}
        formatValue={(value) => `฿${value.toLocaleString("en-US")}`}
      />
    </div>
  )
}
