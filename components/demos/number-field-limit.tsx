"use client"

import { NumberField } from "@/components/arc/number-field/number-field"

export default function NumberFieldLimitDemo() {
  return (
    <div className="w-full max-w-xs">
      <NumberField
        label="Seats"
        min={1}
        max={5}
        defaultValue={4}
        largeStep={2}
        limitHint={(edge, limit) =>
          edge === "max" ? `Your plan has ${limit} seats` : `At least ${limit}`
        }
      />
    </div>
  )
}
