"use client"

import * as React from "react"

import {
  BillingPrice,
  BillingToggle,
} from "@/components/arc/billing-toggle/billing-toggle"

export default function BillingToggleBahtDemo() {
  const [period, setPeriod] = React.useState("year")
  const yearly = period === "year"

  return (
    <div className="flex flex-col items-center gap-6">
      <BillingToggle
        label="รอบบิล"
        value={period}
        onValueChange={setPeriod}
        options={[
          { value: "month", label: "รายเดือน" },
          { value: "year", label: "รายปี", badge: "ลด 15%" },
        ]}
      />
      <BillingPrice
        currency="฿"
        decimals={2}
        amount={yearly ? 508.3 : 598}
        was={yearly ? 598 : undefined}
        period="ต่อเดือน"
      />
    </div>
  )
}
