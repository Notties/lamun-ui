import { BottomSheet, BottomSheetClose } from "@/components/arc/bottom-sheet/bottom-sheet"
import { Button } from "@/components/ui/button"

export default function BottomSheetDemo() {
  return (
    <BottomSheet
      trigger={<Button variant="outline">Trip details</Button>}
      title="Lisbon, 3 nights"
      description="Oct 12 to Oct 15"
      detents={[0.4, 0.9]}
    >
      <div className="flex flex-col gap-4 text-sm">
        <p>Flights, hotel and bookings in one place. Drag the handle up for more.</p>
        <BottomSheetClose asChild>
          <Button variant="secondary">Done</Button>
        </BottomSheetClose>
      </div>
    </BottomSheet>
  )
}
