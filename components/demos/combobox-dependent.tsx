"use client"

import * as React from "react"

import { Combobox } from "@/components/arc/combobox/combobox"

const customers = [
  { value: "northwind", label: "Northwind", phone: "02 123 4567", city: "Bangkok" },
  { value: "sunrise", label: "Sunrise Cafe", phone: "053 456 789", city: "Chiang Mai" },
  { value: "baan-suan", label: "Baan Suan", phone: "076 222 333", city: "Phuket" },
]

export default function ComboboxDependentDemo() {
  const [id, setId] = React.useState("sunrise")
  const customer = customers.find(({ value }) => value === id)

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Combobox label="Customer" options={customers} value={id} onValueChange={setId} />
      <dl className="grid grid-cols-[4rem_1fr] gap-y-1.5 text-sm">
        <dt className="text-muted-foreground">Phone</dt>
        <dd>{customer?.phone ?? "–"}</dd>
        <dt className="text-muted-foreground">City</dt>
        <dd>{customer?.city ?? "–"}</dd>
      </dl>
    </div>
  )
}
