"use client"

import * as React from "react"

import { BrushChart } from "@/components/arc/brush-chart/brush-chart"
import { Button } from "@/components/ui/button"

const day = 24 * 60 * 60 * 1000
const start = Date.UTC(2026, 0, 1)
const visits = Array.from({ length: 240 }, (_, index) => ({
  date: start + index * day,
  value: Math.round(300 + Math.sin(index / 11) * 90 + ((index * 29) % 70)),
}))
const last = visits[visits.length - 1].date

export default function BrushChartJumpsDemo() {
  const [range, setRange] = React.useState<[number, number]>([last - 29 * day, last])
  const days = Math.round((range[1] - range[0]) / day) + 1

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex gap-1">
        {[30, 90, 240].map((length) => (
          <Button
            key={length}
            size="sm"
            variant={days === length ? "secondary" : "ghost"}
            onClick={() => setRange([last - (length - 1) * day, last])}
          >
            {length === 240 ? "All" : `${length} days`}
          </Button>
        ))}
      </div>
      <BrushChart
        data={visits}
        label="Visits"
        unit="visits"
        range={range}
        onRangeChange={setRange}
        height={180}
        overviewHeight={40}
      />
    </div>
  )
}
