"use client"

import * as React from "react"

import { Slider } from "@/components/arc/slider/slider"

export default function SliderLoanDemo() {
  const [amount, setAmount] = React.useState(300000)
  const [months, setMonths] = React.useState(36)
  const rate = 0.07 / 12
  const pay = (amount * rate) / (1 - (1 + rate) ** -months)

  return (
    <div className="flex w-full max-w-sm flex-col gap-6 rounded-lg bg-card p-5 ring-1 ring-border">
      <Slider
        label="Loan"
        min={50000}
        max={1000000}
        step={10000}
        value={amount}
        onValueChange={setAmount}
        format={(value) => `฿${value.toLocaleString("en-US")}`}
      />
      <Slider
        label="Paid back over"
        min={6}
        max={60}
        step={6}
        value={months}
        onValueChange={setMonths}
        format={(value) => `${value} months`}
      />
      <div className="flex items-baseline justify-between border-t border-border pt-4">
        <span className="text-sm text-muted-foreground">Each month</span>
        <span className="text-xl font-semibold tabular-nums" aria-live="polite">
          ฿{Math.round(pay).toLocaleString("en-US")}
        </span>
      </div>
    </div>
  )
}
