import { BottomSheet } from "@/components/arc/bottom-sheet/bottom-sheet"
import { Button } from "@/components/ui/button"

export default function BottomSheetHeightsDemo() {
  return (
    <BottomSheet
      trigger={<Button variant="outline">Nearby places</Button>}
      title="Nearby places"
      description="Drag, or press the handle"
      detents={[0.25, 0.5, 0.92]}
      initialDetent={1}
    >
      <ul className="flex flex-col divide-y divide-border text-sm">
        {[
          "Riverside cafe",
          "Night market",
          "Old customs house",
          "Flower market",
          "Ferry pier",
          "City library",
          "Temple garden",
          "Art center",
        ].map((place) => (
          <li key={place} className="py-3">
            {place}
          </li>
        ))}
      </ul>
    </BottomSheet>
  )
}
