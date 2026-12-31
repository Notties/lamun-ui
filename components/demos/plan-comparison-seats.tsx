"use client"

import * as React from "react"
import { cn } from "cn"

import { Slider } from "@/components/arc/slider/slider"
import { Badge } from "@/components/ui/badge"

export default function PlanComparisonSeatsDemo() {
  const [seats, setSeats] = React.useState(8)
  const plans = [
    { name: "Pay per seat", price: seats * 190, text: "฿190 for each person" },
    { name: "Flat", price: 1990, text: "Up to 50 people" },
  ]
  const best = plans[0].price <= plans[1].price ? 0 : 1

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Slider label="People" min={1} max={50} value={seats} onValueChange={setSeats} />
      <div className="grid gap-3 sm:grid-cols-2">
        {plans.map((plan, index) => (
          <div
            key={plan.name}
            className={cn(
              "flex flex-col gap-1 rounded-lg bg-card p-4 ring-1 ring-border transition-shadow",
              index === best && "ring-2 ring-primary"
            )}
          >
            <p className="flex min-h-6 items-center justify-between text-sm font-medium">
              {plan.name}
              {index === best && <Badge>Costs less</Badge>}
            </p>
            <p className="text-2xl font-semibold tabular-nums">
              ฿{plan.price.toLocaleString("en-US")}
            </p>
            <p className="text-xs text-muted-foreground">{plan.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
