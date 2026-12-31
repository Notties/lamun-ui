"use client"

import { ConfirmMorph } from "@/components/arc/confirm-morph/confirm-morph"

export default function ConfirmMorphHoldDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ConfirmMorph
        label="Delete project"
        prompt="Hold to delete"
        confirmMode="hold"
        onConfirm={() => {}}
      />
      <ConfirmMorph
        label="Reset data"
        prompt="Reset everything?"
        confirmLabel="Reset"
        pendingLabel="Resetting"
        doneLabel="Reset"
        confirmMode="countdown"
        onConfirm={() => {}}
      />
    </div>
  )
}
