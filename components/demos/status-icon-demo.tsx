"use client"

import { useState } from "react"

import { StatusIcon } from "@/components/beui/status-icon"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const states = ["idle", "syncing", "success", "warning", "error"] as const

export default function StatusIconDemo() {
  const [status, setStatus] = useState<(typeof states)[number]>("syncing")

  return (
    <div className="flex flex-col items-center gap-8">
      <StatusIcon status={status} size={40} />
      <Tabs value={status} onValueChange={(value) => setStatus(value as typeof status)}>
        <TabsList aria-label="Status">
          {states.map((state) => (
            <TabsTrigger key={state} value={state}>
              {state}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  )
}
