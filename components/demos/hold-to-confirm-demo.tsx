"use client"

import { HoldToConfirm } from "@/components/arc/hold-to-confirm/hold-to-confirm"

export default function HoldToConfirmDemo() {
  return (
    <HoldToConfirm
      label="Hold to delete project"
      confirmedLabel="Deleted"
      duration={1500}
      onConfirm={() => {}}
    />
  )
}
