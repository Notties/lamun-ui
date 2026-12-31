"use client"

import { confetti } from "@/components/beui/confetti"
import { Button } from "@/components/ui/button"

export default function ConfettiDemo() {
  return (
    <Button data-sound="burst" onClick={(event) => confetti({ origin: event.currentTarget })}>
      Close the year
    </Button>
  )
}
