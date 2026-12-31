"use client"

import * as React from "react"

import { ActivityHeatmap } from "@/components/arc/activity-heatmap/activity-heatmap"

const days = Array.from({ length: 365 }, (_, index) => ({
  date: new Date(Date.UTC(2026, 0, 1 + index)).toISOString().slice(0, 10),
  count: (index * 13 + (index % 17)) % 8,
}))
const names = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "UTC",
})

export default function ActivityHeatmapDetailDemo() {
  const [date, setDate] = React.useState<string | null>("2026-08-13")
  const day = days.find((entry) => entry.date === date)

  return (
    <div className="flex w-full flex-col gap-3">
      <ActivityHeatmap
        days={days}
        label="Deliveries"
        period="2026"
        unit={{ one: "delivery", other: "deliveries" }}
        selectedDate={date}
        onSelectDate={setDate}
      />
      <p className="text-sm text-muted-foreground" role="status">
        {day
          ? `${names.format(new Date(day.date))}: ${day.count === 0 ? "no deliveries" : `${day.count} delivered, all on time`}`
          : "Pick a day"}
      </p>
    </div>
  )
}
