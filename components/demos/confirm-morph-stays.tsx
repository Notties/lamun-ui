"use client"

import { ConfirmMorph } from "@/components/arc/confirm-morph/confirm-morph"

export default function ConfirmMorphStaysDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <ConfirmMorph
        label="Cancel order"
        prompt="Cancel order 1042?"
        confirmLabel="Cancel it"
        cancelLabel="Keep it"
        pendingLabel="Canceling"
        doneLabel="Canceled"
        confirmTimeout={0}
        cancelOnOutsidePress={false}
        onConfirm={() => new Promise((resolve) => setTimeout(resolve, 900))}
      />
      <ConfirmMorph label="Already sent" disabled onConfirm={() => {}} />
    </div>
  )
}
