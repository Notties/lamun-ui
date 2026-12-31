"use client"

import * as React from "react"

import {
  DateRangePicker,
  type DateRange,
} from "@/components/arc/date-range-picker/date-range-picker"

export default function DateRangePickerDemo() {
  const [range, setRange] = React.useState<DateRange | null>(null)

  return (
    <div className="w-full max-w-xs">
      <DateRangePicker
        label="Report period"
        value={range}
        onChange={setRange}
        weekStartsOn={1}
      />
    </div>
  )
}
