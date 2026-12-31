"use client"

import * as React from "react"

import SegmentedControl from "@/components/arc/segmented-control/segmented-control"
import { TextMorph } from "@/components/arc/text-morph/text-morph"

const prices: Record<string, string> = {
  month: "฿590 ต่อเดือน",
  year: "฿490 ต่อเดือน",
  three: "฿390 ต่อเดือน",
}

export default function TextMorphPriceDemo() {
  const [period, setPeriod] = React.useState("month")

  return (
    <div className="flex flex-col items-center gap-5">
      <SegmentedControl
        label="จ่ายแบบ"
        value={period}
        onValueChange={setPeriod}
        options={[
          { value: "month", label: "รายเดือน" },
          { value: "year", label: "รายปี" },
          { value: "three", label: "3 ปี" },
        ]}
      />
      <TextMorph as="p" className="text-2xl font-semibold tabular-nums">
        {prices[period]}
      </TextMorph>
    </div>
  )
}
