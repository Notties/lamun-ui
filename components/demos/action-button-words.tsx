"use client"

import { ActionButton } from "@/components/arc/action-button/action-button"

export default function ActionButtonWordsDemo() {
  return (
    <ActionButton
      label="ส่งใบแจ้งหนี้"
      pendingLabel="กำลังส่ง"
      successLabel="ส่งแล้ว"
      resetAfterMs={4000}
      onAction={() => new Promise<void>((resolve) => setTimeout(resolve, 1200))}
    />
  )
}
