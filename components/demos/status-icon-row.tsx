"use client"

import { useState } from "react"

import { StatusIcon } from "@/components/beui/status-icon"
import { Button } from "@/components/ui/button"

const words = { idle: "Not synced yet", syncing: "Syncing…", success: "Synced just now" }

export default function StatusIconRowDemo() {
  const [status, setStatus] = useState<keyof typeof words>("idle")

  function sync() {
    setStatus("syncing")
    setTimeout(() => setStatus("success"), 2200)
  }

  return (
    <div className="flex w-full max-w-sm items-center gap-3 rounded-lg border bg-card py-3 pr-3 pl-4">
      {/* The words beside it say the same, so it's only for the eye. */}
      <StatusIcon status={status} decorative />
      <span className="flex-1 text-sm" role="status">
        {words[status]}
      </span>
      <Button variant="outline" size="sm" disabled={status === "syncing"} onClick={sync}>
        Sync
      </Button>
    </div>
  )
}
