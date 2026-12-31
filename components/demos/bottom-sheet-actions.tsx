import {
  DownloadMinimalisticIcon,
  ShareIcon,
  TrashBinTrashIcon,
} from "@solar-icons/react/linear"

import { BottomSheet, BottomSheetClose } from "@/components/arc/bottom-sheet/bottom-sheet"
import { Button } from "@/components/ui/button"

export default function BottomSheetActionsDemo() {
  return (
    <BottomSheet
      trigger={<Button variant="outline">Photo options</Button>}
      title="harbour.jpg"
      detents={[0.4]}
    >
      <div className="flex flex-col gap-1">
        <BottomSheetClose asChild>
          <Button variant="ghost" className="justify-start">
            <ShareIcon data-icon="inline-start" />
            Share
          </Button>
        </BottomSheetClose>
        <BottomSheetClose asChild>
          <Button variant="ghost" className="justify-start">
            <DownloadMinimalisticIcon data-icon="inline-start" />
            Download
          </Button>
        </BottomSheetClose>
        <BottomSheetClose asChild>
          <Button variant="ghost" className="justify-start text-destructive">
            <TrashBinTrashIcon data-icon="inline-start" />
            Delete
          </Button>
        </BottomSheetClose>
      </div>
    </BottomSheet>
  )
}
