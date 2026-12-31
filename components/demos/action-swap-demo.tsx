"use client"

import { CheckIcon, PlaneIcon } from "@solar-icons/react/linear"

import { ActionSwap } from "@/components/arc/action-swap/action-swap"

const sendInvite = () => new Promise<void>((resolve) => setTimeout(resolve, 1200))

export default function ActionSwapDemo() {
  return (
    <ActionSwap
      states={[
        { id: "idle", label: "Send invite", icon: <PlaneIcon className="size-4" /> },
        {
          id: "sent",
          label: "Sent",
          icon: <CheckIcon className="size-4" />,
          tone: "success",
          pendingLabel: "Sending",
          holdFor: 2000,
        },
      ]}
      onAction={(next) => (next.id === "sent" ? sendInvite() : undefined)}
    />
  )
}
