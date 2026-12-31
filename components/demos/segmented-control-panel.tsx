"use client"

import * as React from "react"

import SegmentedControl from "@/components/arc/segmented-control/segmented-control"

const sales: Record<string, [string, string, string]> = {
  day: ["฿18,240", "42", "฿434"],
  week: ["฿126,900", "301", "฿422"],
  month: ["฿548,300", "1,284", "฿427"],
}

export default function SegmentedControlPanelDemo() {
  const [range, setRange] = React.useState("week")
  const [total, orders, average] = sales[range]

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <SegmentedControl
        label="ช่วงเวลา"
        fullWidth
        value={range}
        onValueChange={setRange}
        options={[
          { value: "day", label: "วันนี้" },
          { value: "week", label: "สัปดาห์นี้" },
          { value: "month", label: "เดือนนี้" },
        ]}
      />
      <dl className="grid grid-cols-3 gap-3 text-center" aria-live="polite">
        {[
          ["ยอดขาย", total],
          ["ออร์เดอร์", orders],
          ["เฉลี่ยต่อบิล", average],
        ].map(([name, value]) => (
          <div key={name} className="flex flex-col gap-1">
            <dt className="text-xs text-muted-foreground">{name}</dt>
            <dd className="font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
