"use client"

import { ConfirmMorph } from "@/components/arc/confirm-morph/confirm-morph"

export default function ConfirmMorphErrorDemo() {
  return (
    <ConfirmMorph
      label="Remove member"
      prompt="Remove Leo?"
      confirmLabel="Remove"
      pendingLabel="Removing"
      errorLabel="Couldn’t remove"
      onConfirm={() =>
        new Promise((_, reject) => setTimeout(() => reject(new Error("Offline")), 900))
      }
    />
  )
}
