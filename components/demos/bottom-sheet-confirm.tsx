"use client"

import { BottomSheet, BottomSheetClose } from "@/components/arc/bottom-sheet/bottom-sheet"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function BottomSheetConfirmDemo() {
  return (
    <BottomSheet
      trigger={<Button variant="outline">Leave without saving</Button>}
      title="Leave without saving?"
      description="Your 3 changes will be gone."
      detents={[0.32]}
    >
      <div className="flex flex-col gap-2">
        <BottomSheetClose asChild>
          <Button onClick={() => toast.success("Changes saved")}>Save and leave</Button>
        </BottomSheetClose>
        <BottomSheetClose asChild>
          <Button variant="ghost" className="text-destructive">
            Leave anyway
          </Button>
        </BottomSheetClose>
      </div>
    </BottomSheet>
  )
}
