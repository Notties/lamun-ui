"use client"

import * as React from "react"
import { CheckCircleIcon } from "@solar-icons/react/linear"
import { cn } from "cn"

import { TextShimmer } from "@/components/arc/text-shimmer/text-shimmer"
import { Button } from "@/components/ui/button"

const steps = [
  "Reading 48 invoices",
  "Matching them with the bank",
  "Writing the summary",
]

export default function TextShimmerStepsDemo() {
  const [step, setStep] = React.useState(1)

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <ul className="space-y-3 text-sm">
        {steps.map((text, index) => (
          <li key={text} className="flex items-center gap-3">
            {index < step ? (
              <CheckCircleIcon className="size-4 text-success-foreground" />
            ) : (
              <span
                className={cn(
                  "size-4 rounded-full border border-input",
                  index > step && "opacity-50"
                )}
              />
            )}
            {index === step ? (
              <TextShimmer>{text}</TextShimmer>
            ) : (
              <span className={index > step ? "text-muted-foreground" : undefined}>
                {text}
              </span>
            )}
          </li>
        ))}
      </ul>
      <Button
        size="sm"
        variant="outline"
        className="self-start"
        onClick={() => setStep(step === steps.length ? 0 : step + 1)}
      >
        {step === steps.length ? "Start again" : "Next step"}
      </Button>
    </div>
  )
}
