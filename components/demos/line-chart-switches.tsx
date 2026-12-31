"use client"

import * as React from "react"

import { LineChart } from "@/components/arc/line-chart/line-chart"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

const lines = [
  { key: "shop", label: "Shop" },
  { key: "web", label: "Website" },
  { key: "phone", label: "Phone" },
]
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"].map(
  (month, index) => ({
    key: month,
    label: month,
    axisLabel: month,
    values: {
      shop: 60 + index * 4 + ((index * 7) % 9),
      web: 24 + index * 9 + ((index * 5) % 7),
      phone: 42 - index * 3 + ((index * 3) % 5),
    },
  })
)

export default function LineChartSwitchesDemo() {
  const [hidden, setHidden] = React.useState(["phone"])

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap gap-5">
        {lines.map((line) => (
          <Label key={line.key} className="flex items-center gap-2 text-sm font-normal">
            <Checkbox
              checked={!hidden.includes(line.key)}
              onCheckedChange={(checked) =>
                setHidden(
                  checked
                    ? hidden.filter((key) => key !== line.key)
                    : [...hidden, line.key]
                )
              }
            />
            {line.label}
          </Label>
        ))}
      </div>
      <LineChart
        label="Orders by channel"
        unit="orders"
        categoryLabel="Month"
        data={months}
        series={lines}
        legend={false}
        hiddenSeries={hidden}
        onHiddenSeriesChange={setHidden}
        height={200}
      />
    </div>
  )
}
