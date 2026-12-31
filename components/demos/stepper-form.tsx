"use client"

import * as React from "react"

import { Stepper } from "@/components/arc/stepper/stepper"
import { TimePicker } from "@/components/arc/time-picker/time-picker"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const steps = [
  { id: "shop", label: "Shop", description: "What's it called?" },
  { id: "hours", label: "Hours", description: "When are you open?" },
  { id: "check", label: "Check", description: "One last look" },
]

export default function StepperFormDemo() {
  const [step, setStep] = React.useState(0)
  const [name, setName] = React.useState("")
  const [open, setOpen] = React.useState("10:00")

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Stepper
        steps={steps}
        current={step}
        details="current"
        onStepSelect={setStep}
        completeLabel="Your shop is open"
      />
      <div className="min-h-20">
        {step === 0 && (
          <Input
            aria-label="Shop name"
            placeholder="Shop name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        )}
        {step === 1 && (
          <TimePicker
            label="Opens at"
            format="24h"
            minuteStep={30}
            value={open}
            onChange={setOpen}
          />
        )}
        {step === 2 && (
          <p className="text-sm">
            <span className="font-medium">{name || "Your shop"}</span> opens at {open}{" "}
            every day.
          </p>
        )}
        {step === 3 && (
          <p className="text-sm text-muted-foreground">
            You can change all of this later in Settings.
          </p>
        )}
      </div>
      <div className="flex justify-between">
        <Button
          variant="ghost"
          disabled={step === 0}
          onClick={() => setStep(step === 3 ? 0 : step - 1)}
        >
          {step === 3 ? "Start again" : "Back"}
        </Button>
        <Button
          disabled={step === 3 || (step === 0 && !name)}
          onClick={() => setStep(step + 1)}
        >
          {step === 2 ? "Open the shop" : "Next"}
        </Button>
      </div>
    </div>
  )
}
