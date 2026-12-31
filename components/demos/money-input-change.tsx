"use client"

import * as React from "react"

import { MoneyInput } from "@/components/arc/money-input/money-input"

const total = 38500

export default function MoneyInputChangeDemo() {
  const [paid, setPaid] = React.useState<number | null>(50000)
  const change = (paid ?? 0) - total

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <p className="flex justify-between text-sm">
        <span className="text-muted-foreground">To pay</span>
        <span className="tabular-nums">฿385.00</span>
      </p>
      <MoneyInput
        label="เงินที่รับมา"
        currency="THB"
        currencies={["THB"]}
        value={paid}
        onValueChange={setPaid}
        quickAdd={[100, 500, 1000]}
      />
      <p className="flex justify-between text-sm font-medium" aria-live="polite">
        <span>{change < 0 ? "Still to pay" : "Change"}</span>
        <span className="tabular-nums">฿{(Math.abs(change) / 100).toFixed(2)}</span>
      </p>
    </div>
  )
}
