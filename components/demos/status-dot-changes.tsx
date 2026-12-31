"use client"

import * as React from "react"

import { StatusDot } from "@/components/arc/status-dot/status-dot"
import { Button } from "@/components/ui/button"

const steps = [
  { status: "offline", label: "Not connected" },
  { status: "away", label: "Connecting" },
  { status: "online", label: "Connected" },
]

export default function StatusDotChangesDemo() {
  const [step, setStep] = React.useState(0)

  return (
    <div className="flex flex-col items-center gap-5">
      <StatusDot
        size="lg"
        announce
        status={steps[step].status}
        label={steps[step].label}
      />
      <Button
        size="sm"
        variant="outline"
        onClick={() => setStep((step + 1) % steps.length)}
      >
        Next
      </Button>
    </div>
  )
}
