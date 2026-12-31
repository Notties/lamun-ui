"use client"

import { LineChart } from "@/components/arc/line-chart/line-chart"

const sales = [42, 48, 45, 61, 58, 72, 69, 80].map((value, index) => ({
  key: `w${index + 1}`,
  label: `Week ${index + 1}`,
  axisLabel: `W${index + 1}`,
  values: { sales: value * 1000 },
}))

export default function LineChartLinearDemo() {
  return (
    <div className="w-full">
      <LineChart
        label="Weekly sales"
        data={sales}
        curve="linear"
        categoryLabel="Week"
        height={180}
        series={[{ key: "sales", label: "Sales", area: true }]}
        formatValue={(value) => `฿${value.toLocaleString("en-US")}`}
      />
    </div>
  )
}
