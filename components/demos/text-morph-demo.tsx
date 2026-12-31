"use client"

import * as React from "react"

import { TextMorph } from "@/components/arc/text-morph/text-morph"
import { Button } from "@/components/ui/button"

const labels = ["Publish", "Publishing", "Published"]

export default function TextMorphDemo() {
  const [step, setStep] = React.useState(0)

  return (
    <Button variant="outline" onClick={() => setStep((value) => (value + 1) % labels.length)}>
      <TextMorph>{labels[step]}</TextMorph>
    </Button>
  )
}
