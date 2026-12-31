"use client"

import { TrashBinTrashIcon } from "@solar-icons/react/linear"

import { ConfirmMorph } from "@/components/arc/confirm-morph/confirm-morph"

export default function ConfirmMorphThaiDemo() {
  return (
    <ConfirmMorph
      label="ลบสาขา"
      icon={<TrashBinTrashIcon className="size-4" />}
      prompt="ลบสาขาพระราม 9?"
      confirmLabel="ลบ"
      cancelLabel="ยกเลิก"
      pendingLabel="กำลังลบ"
      doneLabel="ลบแล้ว"
      undoLabel="เลิกทำ"
      undoingLabel="กำลังคืนค่า"
      retryLabel="ลองใหม่"
      confirmMode="countdown"
      countdown={5}
      countdownLabel="จะลบใน"
      onConfirm={() => {}}
      onUndo={() => {}}
    />
  )
}
