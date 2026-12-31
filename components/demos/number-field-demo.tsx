"use client"

import * as React from "react"

import { NumberField } from "@/components/arc/number-field/number-field"

export default function NumberFieldDemo() {
  const [seats, setSeats] = React.useState(5)

  return (
    <div className="w-full max-w-xs">
      <NumberField
        label="Seats"
        value={seats}
        onValueChange={setSeats}
        min={1}
        max={500}
        suffix={(count) => (count === 1 ? " seat" : " seats")}
        scrub
      />
    </div>
  )
}
