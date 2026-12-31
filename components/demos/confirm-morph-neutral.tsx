"use client"

import { ArchiveIcon } from "@solar-icons/react/linear"

import { ConfirmMorph } from "@/components/arc/confirm-morph/confirm-morph"

export default function ConfirmMorphNeutralDemo() {
  return (
    <ConfirmMorph
      label="Archive"
      tone="neutral"
      icon={<ArchiveIcon className="size-4" />}
      prompt="Archive this thread?"
      confirmLabel="Archive"
      pendingLabel="Archiving"
      doneLabel="Archived"
      onConfirm={() => new Promise((resolve) => setTimeout(resolve, 1000))}
      onUndo={() => {}}
    />
  )
}
