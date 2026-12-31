"use client"

import * as React from "react"

import {
  BillingPrice,
  BillingToggle,
} from "@/components/arc/billing-toggle/billing-toggle"

const plans = [
  { name: "Starter", month: 290, year: 240 },
  { name: "Team", month: 890, year: 740 },
  { name: "Company", month: 2490, year: 2070 },
]

export default function BillingTogglePlansDemo() {
  const [period, setPeriod] = React.useState("monthly")

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-5">
      <BillingToggle value={period} onValueChange={setPeriod} />
      <div className="grid w-full gap-3 sm:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="flex flex-col gap-2 rounded-lg bg-card p-4 ring-1 ring-border"
          >
            <p className="text-sm font-medium">{plan.name}</p>
            <BillingPrice
              currency="฿"
              amount={period === "yearly" ? plan.year : plan.month}
              period="per month"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
