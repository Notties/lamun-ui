"use client"

import * as React from "react"

import { Calendar } from "@/components/arc/calendar/calendar"
import { Button } from "@/components/ui/button"

const times = ["09:00", "10:30", "13:00", "14:30", "16:00"]

export default function CalendarTimesDemo() {
  const [date, setDate] = React.useState(new Date(2026, 9, 14))
  const [time, setTime] = React.useState("10:30")
  const day = date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  })

  return (
    <div className="flex flex-wrap justify-center gap-6">
      <div className="w-72 max-w-full">
        <Calendar value={date} onChange={setDate} />
      </div>
      <div className="flex w-28 flex-col gap-2">
        <p className="py-2 text-sm font-medium" aria-live="polite">
          {day}
        </p>
        {times.map((name) => (
          <Button
            key={name}
            size="sm"
            variant={name === time ? "default" : "outline"}
            aria-pressed={name === time}
            disabled={date.getDate() % 2 === 1 && name === "13:00"}
            onClick={() => setTime(name)}
          >
            {name}
          </Button>
        ))}
      </div>
    </div>
  )
}
