"use client"

import { DonutChart } from "@/components/arc/donut-chart/donut-chart"

export default function DonutChartMoneyDemo() {
  return (
    <div className="w-full max-w-md">
      <DonutChart
        label="Costs"
        totalLabel="This month"
        legendAction="select"
        groupBelow={0.08}
        otherLabel="Other"
        formatValue={(value) => `฿${value.toLocaleString("en-US")}`}
        data={[
          { key: "rent", label: "Rent", value: 42000 },
          { key: "pay", label: "Salaries", value: 96000 },
          { key: "ads", label: "Ads", value: 18000 },
          { key: "tools", label: "Software", value: 6200 },
          { key: "post", label: "Shipping", value: 4100 },
        ]}
      />
    </div>
  )
}
