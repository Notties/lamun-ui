"use client"

import * as React from "react"

import { SlopeChart } from "@/components/arc/slope-chart/slope-chart"
import { ToggleGroup, ToggleGroupItem } from "@/components/arc/toggle-group/toggle-group"

const items = [
  { key: "coffee", label: "Coffee", start: 38, end: 44 },
  { key: "tea", label: "Tea", start: 30, end: 21 },
  { key: "juice", label: "Juice", start: 12, end: 19 },
  { key: "cake", label: "Cake", start: 20, end: 16 },
]

export default function SlopeChartPickDemo() {
  const [active, setActive] = React.useState<string | null>("juice")

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-4">
      <ToggleGroup label="Product" size="sm" value={active} onValueChange={setActive}>
        {items.map((item) => (
          <ToggleGroupItem key={item.key} value={item.key}>
            {item.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="w-full">
        <SlopeChart
          label="Share of sales"
          startLabel="2025"
          endLabel="2026"
          data={items}
          activeKey={active}
          onActiveChange={(key) => {
            if (key) setActive(key)
          }}
          formatValue={(value) => `${value}%`}
        />
      </div>
    </div>
  )
}
