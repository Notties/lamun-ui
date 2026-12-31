"use client"

import { CheckIcon } from "@solar-icons/react/linear"

import { HoldToConfirm } from "@/components/arc/hold-to-confirm/hold-to-confirm"

export default function HoldToConfirmNeutralDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <HoldToConfirm
        label="Hold to submit"
        confirmedLabel="Submitted"
        tone="neutral"
        icon={<CheckIcon className="size-4" />}
        onConfirm={() => {}}
      />
      <HoldToConfirm label="Hold to delete" disabled onConfirm={() => {}} />
    </div>
  )
}
