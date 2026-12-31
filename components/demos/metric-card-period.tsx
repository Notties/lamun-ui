"use client"

import * as React from "react"

import { MetricCard } from "@/components/arc/metric-card/metric-card"
import SegmentedControl from "@/components/arc/segmented-control/segmented-control"

const numbers: Record<string, [number, string, number, string]> = {
  today: [42, "+5%", 98, "+1%"],
  week: [301, "+9%", 96, "+2%"],
  month: [1284, "+12%", 94, "-1%"],
}

export default function MetricCardPeriodDemo() {
  const [period, setPeriod] = React.useState("week")
  const [orders, more, onTime, change] = numbers[period]

  return (
    <div className="flex w-full max-w-lg flex-col items-start gap-4">
      <SegmentedControl
        label="Period"
        value={period}
        onValueChange={setPeriod}
        options={[
          { value: "today", label: "Today" },
          { value: "week", label: "This week" },
          { value: "month", label: "This month" },
        ]}
      />
      <div className="grid w-full gap-3 sm:grid-cols-2">
        <MetricCard
          label="Orders"
          value={orders}
          context="Compared to the last one"
          change={more}
        />
        <MetricCard
          label="On time"
          value={onTime}
          suffix="%"
          context="Compared to the last one"
          change={change}
        />
      </div>
    </div>
  )
}
