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
        onClick={(event) => confetti({ origin: event.currentTarget, colors: ["#0f67e0", "#9cc3f7", "#171717"] })}
      >
        Brand colors
      </Button>
    </div>
  )
}
