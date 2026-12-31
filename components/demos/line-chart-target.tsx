"use client"

import { LineChart } from "@/components/arc/line-chart/line-chart"

const months = [
  ["ม.ค.", 320, 300],
  ["ก.พ.", 298, 310],
  ["มี.ค.", 354, 330],
  ["เม.ย.", 410, 350],
  ["พ.ค.", 368, 370],
  ["มิ.ย.", 402, 390],
].map(([month, sales, plan]) => ({
  key: String(month),
  label: String(month),
  axisLabel: String(month),
  values: { sales: Number(sales) * 1000, plan: Number(plan) * 1000 },
}))

export default function LineChartTargetDemo() {
  return (
    <div className="w-full">
      <LineChart
        label="ยอดขายเทียบเป้า"
        categoryLabel="เดือน"
        data={months}
        curve="linear"
        height={200}
        formatValue={(value) => `฿${value.toLocaleString("en-US")}`}
        formatTick={(value) => `${value / 1000}K`}
        series={[
          { key: "sales", label: "ยอดขาย", area: true },
          { key: "plan", label: "เป้า", dashed: true },
        ]}
      />
    </div>
  )
}
