import { PinButton } from "@/components/beui/pin-button"

export default function PinButtonDemo() {
  return (
    <div className="flex items-center gap-3">
      <PinButton name="this note" />
      <PinButton name="this note, too" showLabel={false} defaultPinned />
    </div>
  )
}
