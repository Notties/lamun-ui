"use client"

import * as React from "react"

import { DateCalendar } from "@/components/ui/date-picker"

export default function DatePickerInlineDemo() {
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 9, 14))

  return (
    <div className="rounded-xl border bg-card p-3">
      <DateCalendar value={day} onValueChange={setDay} />
    </div>
  )
}
