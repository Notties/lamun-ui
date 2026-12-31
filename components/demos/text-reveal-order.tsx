"use client"

import * as React from "react"

import { TextReveal } from "@/components/arc/text-reveal/text-reveal"
import { Button } from "@/components/ui/button"

export default function TextRevealOrderDemo() {
  const [run, setRun] = React.useState(0)

  return (
    <div className="flex max-w-md flex-col items-center gap-6 text-center">
      <div key={run} className="flex flex-col items-center gap-2">
        <TextReveal as="h3" text="Your shop is open" />
        <TextReveal
          as="p"
          delay={0.5}
          text="The first order usually comes within a week."
          className="text-sm text-muted-foreground"
        />
        <TextReveal
          as="p"
          delay={1}
          text="Share the link to make it sooner."
          className="text-sm text-muted-foreground"
        />
      </div>
      <Button size="sm" variant="outline" onClick={() => setRun((value) => value + 1)}>
        Play again
      </Button>
    </div>
  )
}
