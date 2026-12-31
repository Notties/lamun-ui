"use client"

import * as React from "react"
import { WalletIcon } from "@solar-icons/react/linear"

import { HoldToConfirm } from "@/components/arc/hold-to-confirm/hold-to-confirm"

export default function HoldToConfirmHintDemo() {
  const [holding, setHolding] = React.useState(false)
  const [done, setDone] = React.useState(false)

  return (
    <div className="flex flex-col items-center gap-3">
      <HoldToConfirm
        label="Hold to send ฿2,450"
        confirmedLabel="Sent"
        tone="neutral"
        icon={<WalletIcon className="size-4" />}
        onHoldChange={setHolding}
        onConfirm={() => setDone(true)}
      />
      <p className="min-h-5 text-sm text-muted-foreground" aria-live="polite">
        {done
          ? "It arrives in a minute."
          : holding
            ? "Keep holding. Let go to stop."
            : "Press and hold, or hold Space."}
      </p>
    </div>
  )
}
