"use client"

import * as React from "react"

import { Calendar } from "@/components/arc/calendar/calendar"
import { Button } from "@/components/ui/button"

const months = ["Oct", "Nov", "Dec"]

export default function CalendarMonthDemo() {
  const [date, setDate] = React.useState<Date>()
  const [month, setMonth] = React.useState(new Date(2026, 9, 1))

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-1">
        {months.map((name, index) => (
          <Button
            key={name}
            size="sm"
            variant={month.getMonth() === index + 9 ? "secondary" : "ghost"}
            onClick={() => setMonth(new Date(2026, index + 9, 1))}
          >
            {name}
          </Button>
        ))}
      </div>
      <div className="w-72 max-w-full">
        <Calendar
          value={date}
          onChange={setDate}
          month={month}
          onMonthChange={setMonth}
        />
      </div>
    </div>
  )
}
