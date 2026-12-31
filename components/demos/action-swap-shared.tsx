"use client"

import * as React from "react"

import { ActionSwap } from "@/components/arc/action-swap/action-swap"

export default function ActionSwapSharedDemo() {
  const [follow, setFollow] = React.useState("off")
  const followers = follow === "on" ? 129 : 128

  return (
    <div className="flex w-full max-w-xs items-center justify-between rounded-lg bg-card p-4 text-sm ring-1 ring-border">
      <div>
        <p className="font-medium">Sunrise Cafe</p>
        <p className="text-muted-foreground tabular-nums">{followers} followers</p>
      </div>
      <ActionSwap
        size="sm"
        value={follow}
        onValueChange={setFollow}
        states={[
          { id: "off", label: "Follow", tone: "accent" },
          { id: "on", label: "Following", tone: "quiet" },
        ]}
      />
    </div>
  )
}
