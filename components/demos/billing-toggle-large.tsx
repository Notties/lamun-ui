"use client"

import * as React from "react"

import { BillingToggle } from "@/components/arc/billing-toggle/billing-toggle"

export default function BillingToggleLargeDemo() {
  const [period, setPeriod] = React.useState("quarter")

  return (
    <BillingToggle
      size="lg"
      value={period}
      onValueChange={setPeriod}
      options={[
        { value: "month", label: "Monthly" },
        { value: "quarter", label: "Quarterly" },
        { value: "year", label: "Yearly" },
      ]}
    />
  )
}
