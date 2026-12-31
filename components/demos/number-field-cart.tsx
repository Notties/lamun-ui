"use client"

import * as React from "react"

import { NumberField } from "@/components/arc/number-field/number-field"

export default function NumberFieldCartDemo() {
  const [count, setCount] = React.useState(2)

  return (
    <div className="flex w-full max-w-sm items-end justify-between gap-6 rounded-lg bg-card p-4 ring-1 ring-border">
      <div className="w-36">
        <NumberField
          size="sm"
          label="Paper rolls"
          min={1}
          max={20}
          value={count}
          onValueChange={setCount}
        />
      </div>
      <p className="pb-1 text-lg font-medium tabular-nums" aria-live="polite">
        ฿{(count * 125).toLocaleString("en-US")}
      </p>
    </div>
  )
}
