"use client"

import * as React from "react"

import {
  ScrubInput,
  evaluateScrubExpression,
} from "@/components/arc/scrub-input/scrub-input"
import { Input } from "@/components/ui/input"

export default function ScrubInputSumsDemo() {
  const [text, setText] = React.useState("(1280 - 24) / 2")
  const answer = evaluateScrubExpression(text, ["px"])

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <ScrubInput label="Column" defaultValue={628} min={0} unit="px" />
      <div className="flex items-center gap-3">
        <Input
          aria-label="A sum"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <p className="shrink-0 text-sm tabular-nums" aria-live="polite">
          = {answer ? answer.value : "?"}
        </p>
      </div>
    </div>
  )
}
