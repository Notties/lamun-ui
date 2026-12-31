"use client"

import * as React from "react"

import SegmentedControl from "@/components/arc/segmented-control/segmented-control"

export default function SegmentedControlDemo() {
  const [range, setRange] = React.useState("week")

  return (
    <SegmentedControl
      label="Range"
      value={range}
      onValueChange={setRange}
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
    />
  )
}
