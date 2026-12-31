"use client"

import * as React from "react"

import SegmentedControl from "@/components/arc/segmented-control/segmented-control"
import { WaffleChart } from "@/components/arc/waffle-chart/waffle-chart"

const years: Record<string, [number, number, number]> = {
  "2024": [58.4, 28.1, 13.5],
  "2025": [44.2, 41.6, 14.2],
  "2026": [31.7, 54.8, 13.5],
}

export default function WaffleChartYearsDemo() {
  const [year, setYear] = React.useState("2026")
  const [cash, qr, card] = years[year]

  return (
    <div className="flex w-full max-w-lg flex-col items-start gap-5">
      <SegmentedControl
        label="Year"
        value={year}
        onValueChange={setYear}
        options={Object.keys(years).map((value) => ({ value, label: value }))}
      />
      <div className="w-full">
        <WaffleChart
          label="How people pay"
          accentKey="qr"
          decimals={1}
          data={[
            { key: "qr", label: "PromptPay", value: qr },
            { key: "cash", label: "Cash", value: cash },
            { key: "card", label: "Card", value: card },
          ]}
        />
      </div>
    </div>
  )
}
