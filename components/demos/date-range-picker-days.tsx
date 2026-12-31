"use client"

import * as React from "react"

import {
  type DateRange,
  DateRangePicker,
} from "@/components/arc/date-range-picker/date-range-picker"

const price = 1200

export default function DateRangePickerDaysDemo() {
  const [range, setRange] = React.useState<DateRange | null>({
    start: new Date(2026, 9, 14),
    end: new Date(2026, 9, 17),
  })
  const nights = range
    ? Math.round((range.end.getTime() - range.start.getTime()) / 86400000)
    : 0

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <DateRangePicker
        label="Rent a card reader"
        months={1}
        presets={[]}
        value={range}
        onChange={setRange}
      />
      <p className="flex justify-between text-sm" aria-live="polite">
        <span className="text-muted-foreground">
          {nights} days × ฿{price.toLocaleString("en-US")}
        </span>
        <span className="font-medium tabular-nums">
          ฿{(nights * price).toLocaleString("en-US")}
        </span>
      </p>
    </div>
  )
}
