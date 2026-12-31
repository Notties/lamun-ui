"use client"

import {
  DateRangePicker,
  type DateRangePreset,
} from "@/components/arc/date-range-picker/date-range-picker"

const day = (today: Date, offset: number) =>
  new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset)
const presets: DateRangePreset[] = [
  { label: "วันนี้", range: (today) => ({ start: today, end: today }) },
  { label: "7 วันที่ผ่านมา", range: (today) => ({ start: day(today, -6), end: today }) },
  {
    label: "เดือนนี้",
    range: (today) => ({
      start: new Date(today.getFullYear(), today.getMonth(), 1),
      end: today,
    }),
  },
]

export default function DateRangePickerThaiDemo() {
  return (
    <div className="w-full max-w-xs">
      <DateRangePicker
        label="ช่วงวันที่"
        locale="th-TH"
        weekStartsOn={1}
        months={1}
        presets={presets}
        defaultValue={{ start: new Date(2026, 9, 1), end: new Date(2026, 9, 14) }}
      />
    </div>
  )
}
