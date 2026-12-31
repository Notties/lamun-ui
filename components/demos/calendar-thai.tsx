"use client"

import * as React from "react"

import { Calendar } from "@/components/arc/calendar/calendar"

export default function CalendarThaiDemo() {
  const [date, setDate] = React.useState<Date>(new Date(2026, 9, 14))

  return <Calendar locale="th-TH" value={date} onChange={setDate} />
}
