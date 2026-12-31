"use client"

import * as React from "react"

import { HoldToConfirm } from "@/components/arc/hold-to-confirm/hold-to-confirm"
import { Button } from "@/components/ui/button"

export default function HoldToConfirmResetDemo() {
  const [confirmed, setConfirmed] = React.useState(false)

  return (
    <div className="flex items-center gap-3">
      <HoldToConfirm
        label="Hold to empty the bin"
        confirmedLabel="Empty"
        confirmed={confirmed}
        onConfirm={() => setConfirmed(true)}
      />
      <Button variant="ghost" disabled={!confirmed} onClick={() => setConfirmed(false)}>
        Start over
      </Button>
    </div>
  )
}
