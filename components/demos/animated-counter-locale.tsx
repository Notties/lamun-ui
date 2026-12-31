"use client"

import * as React from "react"

import { AnimatedCounter } from "@/components/arc/animated-counter/animated-counter"
import { Button } from "@/components/ui/button"

export default function AnimatedCounterLocaleDemo() {
  const [amount, setAmount] = React.useState(12480.5)

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap justify-center gap-12">
        <AnimatedCounter
          label="ไทย"
          value={amount}
          decimals={2}
          prefix="฿"
          locale="th-TH"
        />
        <AnimatedCounter
          label="Deutschland"
          value={amount}
          decimals={2}
          suffix=" €"
          locale="de-DE"
        />
      </div>
      <Button
        size="sm"
        variant="outline"
        onClick={() => setAmount((value) => (value > 90000 ? 12480.5 : value * 1.6))}
      >
        Another number
      </Button>
    </div>
  )
}
