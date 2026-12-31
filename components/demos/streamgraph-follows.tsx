"use client"

import * as React from "react"

import { Streamgraph } from "@/components/arc/streamgraph/streamgraph"

const series = [
  { key: "bread", label: "Bread" },
  { key: "cake", label: "Cake" },
  { key: "coffee", label: "Coffee" },
]
const data = Array.from({ length: 20 }, (_, week) => ({
  key: `w${week}`,
  label: `Week ${week + 1}`,
  axisLabel: week % 5 === 0 ? `W${week + 1}` : undefined,
  values: {
    bread: Math.round(44 + 12 * Math.sin(week / 2)),
    cake: Math.round(24 + 10 * Math.cos(week / 3)),
    coffee: 30 + week * 2,
  },
}))

export default function StreamgraphFollowsDemo() {
  const [text, setText] = React.useState("Move over the chart")

  return (
    <div className="flex w-full flex-col gap-3">
      <Streamgraph
        label="What people buy"
        height={200}
        unit="sold"
        legend={false}
        data={data}
        series={series}
        onActiveChange={(index, key) =>
          setText(
            index === null
              ? "Move over the chart"
              : `${data[index].label}: ${series.map((item) => `${item.label} ${data[index].values[item.key as "bread"]}`).join(", ")}${key ? `. You're on ${key}.` : ""}`
          )
        }
      />
      <p className="min-h-5 text-sm text-muted-foreground" role="status">
        {text}
      </p>
    </div>
  )
}
