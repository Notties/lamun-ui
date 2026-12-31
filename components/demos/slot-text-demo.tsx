"use client"

import * as React from "react"

import { SlotText } from "@/components/arc/slot-text/slot-text"
import { Button } from "@/components/ui/button"

export default function SlotTextDemo() {
  const [revenue, setRevenue] = React.useState(48250)

  return (
    <div className="flex flex-col items-center gap-5">
      <span className="text-3xl font-medium tabular-nums">
        <SlotText
          value={revenue}
          format={(value) => `฿${value.toLocaleString("en-US")}`}
          announce
        />
      </span>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setRevenue((value) => (value * 7) % 89000)}
      >
        Roll
      </Button>
    </div>
  )
}
