"use client"

import * as React from "react"

import { MoneyInput } from "@/components/arc/money-input/money-input"

export default function MoneyInputDemo() {
  const [amount, setAmount] = React.useState<number | null>(150000)

  return (
    <div className="w-full max-w-xs">
      <MoneyInput
        label="Amount"
        name="amount"
        value={amount}
        onValueChange={setAmount}
        defaultCurrency="THB"
        currencies={["THB", "USD"]}
        quickAdd={[100, 500, 1000]}
      />
    </div>
  )
}
