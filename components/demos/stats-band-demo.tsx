"use client"

import * as React from "react"

import {
  StatsBand,
  type Stat,
  type StatsBandLayout,
} from "@/components/arc/blocks/stats-band/stats-band"
import SegmentedControl from "@/components/arc/segmented-control/segmented-control"

const stats: Stat[] = [
  {
    value: 48_200,
    notation: "compact",
    decimals: 1,
    label: "Orders this year",
    detail: "Across 12 branches",
    context: "Up from 39.5K last year",
    visual: { kind: "trend", values: [28, 31, 30, 35, 38, 37, 42, 45, 44, 49, 52, 57] },
  },
  {
    value: 99.98,
    decimals: 2,
    suffix: "%",
    label: "Uptime over 90 days",
    detail: "Measured every minute",
    context: "One incident, 26 minutes",
    visual: { kind: "uptime", days: Array.from({ length: 90 }, (_, day) => (day === 61 ? 98.2 : 100)) },
  },
  {
    value: 42,
    suffix: "ms",
    label: "Median response time",
    detail: "Measured in Bangkok",
    context: "95% finish within 110 ms",
    visual: { kind: "distribution", bins: [2, 9, 20, 27, 16, 10, 6, 4, 3, 2, 1, 1], max: 140, marker: 42 },
  },
]

export default function StatsBandDemo() {
  const [layout, setLayout] = React.useState<StatsBandLayout>("divided")

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <SegmentedControl
        label="Stats layout"
        options={[
          { value: "divided", label: "Divided" },
          { value: "plain", label: "Plain" },
        ]}
        value={layout}
        onValueChange={(value) => setLayout(value as StatsBandLayout)}
      />
      <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
        <StatsBand layout={layout} stats={stats} title="The year so far" description="January to December 2026" />
      </div>
    </div>
  )
}
