"use client"

import * as React from "react"

import { RadioCards } from "@/components/arc/radio-cards/radio-cards"

const fees: Record<string, number> = { pickup: 0, standard: 40, today: 120 }

export default function RadioCardsTotalDemo() {
  const [way, setWay] = React.useState("standard")

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <RadioCards
        aria-label="Delivery"
        layout="list"
        value={way}
        onValueChange={setWay}
        options={[
          {
            value: "pickup",
            label: "Pick up",
            description: "Rama 9 branch, from 10:00",
            meta: "Free",
          },
          {
            value: "standard",
            label: "Standard",
            description: "2 to 3 days",
            meta: "฿40",
          },
          {
            value: "today",
            label: "Today",
            description: "Inside Bangkok, before 20:00",
            meta: "฿120",
          },
        ]}
      />
      <div className="flex justify-between border-t border-border pt-3 text-sm font-medium">
        <span>Total</span>
        <span className="tabular-nums" aria-live="polite">
          ฿{(1280 + fees[way]).toLocaleString("en-US")}
        </span>
      </div>
    </div>
  )
}
