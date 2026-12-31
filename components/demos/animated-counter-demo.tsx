"use client"

import * as React from "react"

import { AnimatedCounter } from "@/components/arc/animated-counter/animated-counter"
import { Button } from "@/components/ui/button"

export default function AnimatedCounterDemo() {
  const [amount, setAmount] = React.useState(12480)

  return (
    <div className="flex flex-col items-center gap-5">
      <AnimatedCounter label="Raised" value={amount} prefix="฿" />
      <Button variant="outline" size="sm" onClick={() => setAmount((value) => value + 1250)}>
        Add ฿1,250
      </Button>
    </div>
  )
}
