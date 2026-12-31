"use client"

import * as React from "react"

import { Calendar } from "@/components/arc/calendar/calendar"

const booked = [6, 7, 8, 15, 21, 22]

export default function CalendarBookedDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 9, 13))

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-72 max-w-full">
        <Calendar
          value={date}
          onChange={setDate}
          disabledDates={(day) => day.getMonth() === 9 && booked.includes(day.getDate())}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        {booked.length} days are taken in October
      </p>
    </div>
  )
}
