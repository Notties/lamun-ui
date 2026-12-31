"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Milestone,
  MilestoneDescription,
  MilestoneTimeline,
  MilestoneTitle,
} from "@/components/ui/milestone-timeline"

const stages = [
  { title: "Order", text: "Paid by card" },
  { title: "Print", text: "500 leaflets" },
  { title: "Cut and fold", text: "A5, two folds" },
  { title: "Pick up", text: "Counter 2" },
]

export default function MilestoneTimelineMovesDemo() {
  const [reached, setReached] = React.useState(1)

  return (
    <div className="flex w-full flex-col items-start gap-6">
      <MilestoneTimeline aria-label="Print job" orientation="horizontal">
        {stages.map(({ title, text }, index) => (
          <Milestone
            key={title}
            status={index < reached ? "complete" : index === reached ? "current" : "upcoming"}
          >
            <MilestoneTitle>{title}</MilestoneTitle>
            <MilestoneDescription>{text}</MilestoneDescription>
          </Milestone>
        ))}
      </MilestoneTimeline>
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          disabled={reached === 0}
          onClick={() => setReached(reached - 1)}
        >
          Back
        </Button>
        <Button
          size="sm"
          disabled={reached === stages.length}
          onClick={() => setReached(reached + 1)}
        >
          Next stage
        </Button>
      </div>
    </div>
  )
}
