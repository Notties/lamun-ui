"use client"

import { confetti } from "@/components/beui/confetti"
import { Button } from "@/components/ui/button"

export default function ConfettiOptionsDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button
        variant="outline"
        onClick={(event) => confetti({ origin: event.currentTarget, count: 24, power: 0.6 })}
      >
        A small one
      </Button>
      <Button
        variant="outline"
        onClick={(event) => confetti({ origin: event.currentTarget, colors: ["#ff6900", "#ffb27a", "#1f2937"] })}
      >
        Brand colors
      </Button>
    </div>
  )
}
