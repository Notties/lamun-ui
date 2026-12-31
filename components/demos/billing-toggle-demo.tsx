"use client"

import * as React from "react"

import {
  BillingPrice,
  BillingToggle,
} from "@/components/arc/billing-toggle/billing-toggle"

export default function BillingToggleDemo() {
  const [period, setPeriod] = React.useState("monthly")
  const yearly = period === "yearly"

  return (
    <div className="flex flex-col items-center gap-6">
      <BillingToggle
        value={period}
        onValueChange={setPeriod}
        options={[
          { value: "monthly", label: "Monthly" },
          {
            value: "yearly",
            label: "Yearly",
            badge: "Save 20%",
            activeBadge: "You save $48",
          },
        ]}
      />
      <BillingPrice
        amount={yearly ? 16 : 20}
        was={yearly ? 20 : undefined}
        period={yearly ? "per month, billed yearly" : "per month"}
      />
    </div>
  )
}
