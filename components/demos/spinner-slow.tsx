"use client"

import * as React from "react"

import { Spinner } from "@/components/ui/spinner"

const steps = [
  "Making the report…",
  "Still working. A year of orders takes a moment…",
  "Almost there…",
]

export default function SpinnerSlowDemo() {
  const [step, setStep] = React.useState(0)

  React.useEffect(() => {
    const timer = setInterval(() => setStep((step) => (step + 1) % steps.length), 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex flex-col items-center gap-3 text-center text-sm text-muted-foreground">
      <Spinner className="size-6" />
      <p aria-live="polite">{steps[step]}</p>
    </div>
  )
}
