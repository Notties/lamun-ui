"use client"

import * as React from "react"

import { MoneyInput } from "@/components/arc/money-input/money-input"

const rates: Record<string, number> = { THB: 1, USD: 34.2, EUR: 37.1 }

export default function MoneyInputCurrencyDemo() {
  const [currency, setCurrency] = React.useState("USD")
  const [value, setValue] = React.useState<number | null>(12000)

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <MoneyInput
        label="Price"
        currencies={["THB", "USD", "EUR"]}
        currency={currency}
        onCurrencyChange={setCurrency}
        value={value}
        onValueChange={setValue}
        quickAdd={[]}
      />
      <p className="text-xs text-muted-foreground" aria-live="polite">
        About ฿
        {Math.round(((value ?? 0) / 100) * rates[currency]).toLocaleString("en-US")} at
        today&apos;s rate
      </p>
    </div>
  )
}
