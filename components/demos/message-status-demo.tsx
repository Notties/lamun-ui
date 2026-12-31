"use client"

import { useState } from "react"

import { MessageStatus } from "@/components/beui/message-status"
import { Button } from "@/components/ui/button"

const stages = ["sending", "sent", "delivered", "read"] as const

export default function MessageStatusDemo() {
  const [stage, setStage] = useState(0)

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-col items-end gap-1.5">
        <p className="rounded-xl bg-primary px-4 py-2.5 text-sm text-primary-foreground">The samples are on their way.</p>
        <MessageStatus status={stages[stage]} showLabel />
      </div>
      <Button variant="outline" size="sm" onClick={() => setStage((stage + 1) % stages.length)}>
        Next
      </Button>
    </div>
  )
}
