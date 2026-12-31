"use client"

import { TrashBinTrashIcon } from "@solar-icons/react/linear"

import { ConfirmMorph } from "@/components/arc/confirm-morph/confirm-morph"

export default function ConfirmMorphDemo() {
  return (
    <ConfirmMorph
      label="Delete files"
      icon={<TrashBinTrashIcon className="size-4" />}
      prompt="Delete 3 files?"
      onConfirm={() => {}}
      onUndo={() => {}}
    />
  )
}
