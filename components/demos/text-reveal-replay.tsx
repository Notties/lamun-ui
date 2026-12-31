"use client"

import * as React from "react"

import { TextReveal } from "@/components/arc/text-reveal/text-reveal"
import { Button } from "@/components/ui/button"

export default function TextRevealReplayDemo() {
  const [run, setRun] = React.useState(0)

  return (
    <div className="flex max-w-sm flex-col items-center gap-6 text-center">
      <TextReveal
        key={run}
        as="p"
        text="Plan the week, share it with the team and get back to work."
      />
      <Button variant="outline" size="sm" onClick={() => setRun((value) => value + 1)}>
        Play again
      </Button>
    </div>
  )
}
