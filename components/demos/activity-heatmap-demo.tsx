"use client"

import * as React from "react"

import { ActivityHeatmap } from "@/components/arc/activity-heatmap/activity-heatmap"

const days = Array.from({ length: 182 }, (_, index) => {
  const weekend = index % 7 > 4
  return {
    date: new Date(Date.UTC(2026, 0, 5 + index)).toISOString().slice(0, 10),
    count: Math.max(0, ((index * 7 + (index % 11) * 5) % 13) - (weekend ? 8 : 2)),
  }
})

export default function ActivityHeatmapDemo() {
  const [selected, setSelected] = React.useState<string | null>(null)

  return (
    <div className="w-full">
      <ActivityHeatmap
        days={days}
        label="Contributions in 2026"
        period="Jan to Jul 2026"
        selectedDate={selected}
        onSelectDate={setSelected}
      />
    </div>
  )
}
