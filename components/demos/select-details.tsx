"use client"

import * as React from "react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const plans = [
  { id: "free", name: "Free", text: "1 shop, 100 products" },
  { id: "team", name: "Team", text: "5 shops, no limit on products" },
  { id: "company", name: "Company", text: "Any number of shops, with support" },
]

export default function SelectDetailsDemo() {
  const [plan, setPlan] = React.useState("team")

  return (
    <Select value={plan} onValueChange={setPlan}>
      <SelectTrigger className="w-52" aria-label="Plan">
        <SelectValue>{plans.find(({ id }) => id === plan)?.name}</SelectValue>
      </SelectTrigger>
      <SelectContent className="w-72">
        {plans.map((plan) => (
          <SelectItem key={plan.id} value={plan.id} textValue={plan.name}>
            <span className="flex flex-col py-0.5">
              {plan.name}
              <span className="text-xs text-muted-foreground">{plan.text}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
