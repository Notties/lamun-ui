"use client"

import { ActionButton } from "@/components/arc/action-button/action-button"

const publish = () => new Promise<void>((resolve) => setTimeout(resolve, 1400))

export default function ActionButtonDemo() {
  return (
    <ActionButton
      label="Publish"
      pendingLabel="Publishing"
      successLabel="Published"
      onAction={publish}
    />
  )
}
