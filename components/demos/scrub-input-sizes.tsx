import { ScrubInput } from "@/components/arc/scrub-input/scrub-input"

export default function ScrubInputSizesDemo() {
  return (
    <div className="grid w-full max-w-sm grid-cols-3 gap-2">
      <ScrubInput size="sm" label="X" defaultValue={24} />
      <ScrubInput
        size="sm"
        label="Angle"
        defaultValue={350}
        min={0}
        max={360}
        step={5}
        wrap
        unit="°"
      />
      <ScrubInput size="sm" label="Z" defaultValue={0} disabled />
    </div>
  )
}
