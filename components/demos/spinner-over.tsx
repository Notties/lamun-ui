"use client"

import * as React from "react"
import { RefreshIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function SpinnerOverDemo() {
  const [busy, setBusy] = React.useState(false)
  const [sales, setSales] = React.useState(48200)

  async function refresh() {
    setBusy(true)
    // Your request goes here.
    await new Promise((resolve) => setTimeout(resolve, 1400))
    setSales(sales + 1350)
    setBusy(false)
  }

  return (
    <div
      className="flex w-full max-w-xs flex-col gap-4 rounded-lg p-4 ring-1 ring-border"
      aria-busy={busy}
    >
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        Sales today
        <Button
          size="icon-xs"
          variant="ghost"
          aria-label="Refresh"
          disabled={busy}
          onClick={refresh}
        >
          {busy ? <Spinner /> : <RefreshIcon />}
        </Button>
      </div>
      <p
        className={
          busy
            ? "text-2xl font-medium tabular-nums opacity-40 transition-opacity"
            : "text-2xl font-medium tabular-nums transition-opacity"
        }
      >
        ฿{sales.toLocaleString("en-US")}
      </p>
    </div>
  )
}
