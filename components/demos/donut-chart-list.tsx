"use client"

import * as React from "react"
import { cn } from "cn"

import { DonutChart } from "@/components/arc/donut-chart/donut-chart"

const branches = [
  { key: "rama9", label: "Rama 9", value: 182000 },
  { key: "ari", label: "Ari", value: 124000 },
  { key: "cnx", label: "Chiang Mai", value: 86000 },
]

export default function DonutChartListDemo() {
  const [active, setActive] = React.useState<string | null>("ari")

  return (
    <div className="flex w-full max-w-md flex-wrap items-center justify-center gap-8">
      <DonutChart
        label="Sales by branch"
        size={168}
        legend={false}
        data={branches}
        activeKey={active}
        onActiveChange={setActive}
        formatValue={(value) => `฿${Math.round(value / 1000)}K`}
      />
      <ul className="w-44 text-sm">
        {branches.map((branch) => (
          <li
            key={branch.key}
            onPointerEnter={() => setActive(branch.key)}
            onPointerLeave={() => setActive(null)}
            className={cn(
              "flex justify-between rounded-md px-3 py-2 transition-colors",
              active === branch.key && "bg-muted font-medium"
            )}
          >
            <span>{branch.label}</span>
            <span className="tabular-nums">฿{branch.value.toLocaleString("en-US")}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
