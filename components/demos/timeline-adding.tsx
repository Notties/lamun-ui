"use client"

import * as React from "react"
import { AddCircleIcon } from "@solar-icons/react/linear"

import { Timeline } from "@/components/arc/timeline/timeline"
import { Button } from "@/components/ui/button"

const start = Array.from({ length: 6 }, (_, index) => ({
  id: `n${6 - index}`,
  at: Date.UTC(2026, 9, 14, 8 - index, 12),
  actor: index % 2 ? "Leo" : "Maya",
  title: index % 2 ? "counted the shelf" : "restocked paper",
  meta: `Shelf ${index + 1}`,
}))

export default function TimelineAddingDemo() {
  const [events, setEvents] = React.useState(start)
  const hour = events.length - 6

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-4">
      <Button
        size="sm"
        variant="outline"
        disabled={hour === 4}
        onClick={() =>
          setEvents([
            {
              id: `n${events.length + 1}`,
              at: Date.UTC(2026, 9, 14, 9 + hour, 5),
              actor: "Sara",
              title: "sold the last box",
              meta: `Shelf ${hour + 1}`,
            },
            ...events,
          ])
        }
      >
        <AddCircleIcon />
        Add an event
      </Button>
      <div className="w-full">
        <Timeline
          label="Shelf activity"
          now={Date.UTC(2026, 9, 14, 13)}
          scrollToNew
          maxHeight={280}
          events={events}
        />
      </div>
    </div>
  )
}
