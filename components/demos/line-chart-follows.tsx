"use client"

import * as React from "react"

import { LineChart, type LineChartDatum } from "@/components/arc/line-chart/line-chart"

const visits = [820, 932, 901, 1034, 1290, 1330, 1320, 1180, 1240, 1410].map(
  (value, index) => ({
    key: `d${index}`,
    label: `${index + 5} October`,
    axisLabel: index % 3 === 0 ? `${index + 5} Oct` : undefined,
    values: { visits: value },
  })
)

export default function LineChartFollowsDemo() {
  const [active, setActive] = React.useState<LineChartDatum | null>(null)
  const shown = active ?? visits[visits.length - 1]

  return (
    <div className="flex w-full flex-col gap-3">
      <div>
        <p className="text-2xl font-semibold tabular-nums">
          {Number(shown.values.visits).toLocaleString("en-US")}
        </p>
        <p className="text-sm text-muted-foreground">visits on {shown.label}</p>
      </div>
      <LineChart
        label="Visits"
        data={visits}
        series={[{ key: "visits", label: "Visits", area: true }]}
        height={180}
        legend={false}
        onActiveChange={(_, datum) => setActive(datum)}
      />
    </div>
  )
}
