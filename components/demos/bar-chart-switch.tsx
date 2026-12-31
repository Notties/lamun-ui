"use client"

import * as React from "react"

import { BarChart } from "@/components/arc/bar-chart/bar-chart"
import SegmentedControl from "@/components/arc/segmented-control/segmented-control"

const sets = {
  week: {
    period: "This week",
    bars: [
      ["Mon", 18],
      ["Tue", 24],
      ["Wed", 21],
      ["Thu", 29],
      ["Fri", 38],
      ["Sat", 52],
      ["Sun", 44],
    ],
  },
  last: {
    period: "Last week",
    bars: [
      ["Mon", 15],
      ["Tue", 19],
      ["Wed", 26],
      ["Thu", 22],
      ["Fri", 31],
      ["Sat", 47],
      ["Sun", 49],
    ],
  },
} as const

export default function BarChartSwitchDemo() {
  const [week, setWeek] = React.useState<"week" | "last">("week")

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-4">
      <SegmentedControl
        label="Week"
        value={week}
        onValueChange={(value) => setWeek(value as "week" | "last")}
        options={[
          { value: "last", label: "Last week" },
          { value: "week", label: "This week" },
        ]}
      />
      <div className="w-full">
        <BarChart
          label="Orders"
          period={sets[week].period}
          data={sets[week].bars.map(([day, value]) => ({
            key: day,
            label: day,
            axisLabel: day[0],
            value,
          }))}
        />
      </div>
    </div>
  )
}
