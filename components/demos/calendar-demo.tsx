"use client"

import * as React from "react"

import { Calendar } from "@/components/arc/calendar/calendar"

export default function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 9, 14))

  return (
    <Calendar
      value={date}
      onChange={setDate}
      minDate={new Date(2026, 9, 1)}
      disabledDates={(day) => day.getDay() === 0}
    />
  )
}
