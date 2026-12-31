"use client"

import {
  DateRangePicker,
  type DateRangePreset,
} from "@/components/arc/date-range-picker/date-range-picker"

const presets: DateRangePreset[] = [7, 14, 30].map((days) => ({
  label: `Next ${days} days`,
  range: (today) => ({
    start: today,
    end: new Date(today.getFullYear(), today.getMonth(), today.getDate() + days - 1),
  }),
}))

export default function DateRangePickerPresetsDemo() {
  return (
    <div className="w-full max-w-xs">
      <DateRangePicker
        label="Leave"
        months={1}
        presets={presets}
        placeholder="Choose your days off"
      />
    </div>
  )
}
