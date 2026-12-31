"use client"

import { HoldToConfirm } from "@/components/arc/hold-to-confirm/hold-to-confirm"

export default function HoldToConfirmDurationsDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <HoldToConfirm
        label="Clear the cart"
        confirmedLabel="Cleared"
        duration={600}
        onConfirm={() => {}}
      />
      <HoldToConfirm
        label="Close the account"
        confirmedLabel="Closed"
        duration={3000}
        onConfirm={() => {}}
      />
    </div>
  )
}
