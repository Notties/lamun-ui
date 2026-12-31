"use client"

import * as React from "react"

import { BrushChart } from "@/components/arc/brush-chart/brush-chart"

const day = 24 * 60 * 60 * 1000
const start = Date.UTC(2026, 0, 1)
const days = Array.from({ length: 240 }, (_, index) => ({
  date: start + index * day,
  value: Math.round(420 + index * 2.2 + Math.sin(index / 9) * 70 + ((index * 37) % 60)),
}))

export default function BrushChartDemo() {
  const [range, setRange] = React.useState<[number, number]>([
    days[150].date,
    days[239].date,
  ])

  return (
    <div className="w-full">
      <BrushChart
        data={days}
        label="Daily active users"
        unit="users"
        range={range}
        onRangeChange={setRange}
        annotations={[
          { date: Date.UTC(2026, 6, 6), label: "v2", description: "Offline mode" },
        ]}
      />
    </div>
  )
}
