"use client"

import { ActionSwap } from "@/components/arc/action-swap/action-swap"

export default function ActionSwapFailureDemo() {
  return (
    <ActionSwap
      failureLabel="Couldn’t send, retry"
      states={[
        { id: "idle", label: "Send report" },
        { id: "sent", label: "Sent", tone: "success", pendingLabel: "Sending" },
      ]}
      onAction={() =>
        new Promise((_, reject) => setTimeout(() => reject(new Error("Offline")), 1000))
      }
    />
  )
}
