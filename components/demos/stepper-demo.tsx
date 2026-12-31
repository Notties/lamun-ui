"use client"

import * as React from "react"

import { Stepper } from "@/components/arc/stepper/stepper"
import { Button } from "@/components/ui/button"

const steps = [
  { id: "cart", label: "Cart" },
  { id: "shipping", label: "Shipping", description: "Address and delivery" },
  { id: "payment", label: "Payment" },
]

export default function StepperDemo() {
  const [step, setStep] = React.useState(1)

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-6">
      <Stepper current={step} onStepSelect={setStep} steps={steps} />
      <Button
        variant="outline"
        size="sm"
        onClick={() => setStep((value) => (value + 1) % steps.length)}
      >
        Next step
      </Button>
    </div>
  )
}
