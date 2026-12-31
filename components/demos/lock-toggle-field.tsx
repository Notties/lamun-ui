"use client"

import { useState } from "react"

import { LockToggle } from "@/components/beui/lock-toggle"
import { Input } from "@/components/ui/input"

export default function LockToggleFieldDemo() {
  const [locked, setLocked] = useState(true)

  return (
    <div className="flex w-full max-w-sm items-center gap-2">
      <Input aria-label="Exchange rate" defaultValue="34.85" readOnly={locked} className={locked ? "text-muted-foreground" : undefined} />
      <LockToggle locked={locked} onLockedChange={setLocked} showLabel={false} labels={{ lock: "Lock the exchange rate" }} />
    </div>
  )
}
