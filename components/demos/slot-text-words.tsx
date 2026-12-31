"use client"

import * as React from "react"

import { SlotText } from "@/components/arc/slot-text/slot-text"
import { Button } from "@/components/ui/button"

const cities = ["Bangkok", "Lisbon", "Kyoto", "Oslo"]

export default function SlotTextWordsDemo() {
  const [index, setIndex] = React.useState(0)

  return (
    <div className="flex flex-col items-center gap-5">
      <span className="text-2xl font-medium">
        <SlotText value={cities[index]} spins={0} />
      </span>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIndex((value) => (value + 1) % cities.length)}
      >
        Next city
      </Button>
    </div>
  )
}
