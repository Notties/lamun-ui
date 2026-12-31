"use client"

import * as React from "react"

import { Calendar, useToday } from "@/components/arc/calendar/calendar"

export default function CalendarTodayDemo() {
  const [date, setDate] = React.useState<Date>()
  const today = useToday()
  const last = today
    ? new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30)
    : undefined

  return (
    <Calendar
      showToday
      value={date}
      onChange={setDate}
      minDate={today ?? undefined}
      maxDate={last}
    />
  )
}
