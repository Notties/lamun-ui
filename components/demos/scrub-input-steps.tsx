import { ScrubInput } from "@/components/arc/scrub-input/scrub-input"

export default function ScrubInputStepsDemo() {
  return (
    <div className="grid w-full max-w-sm grid-cols-2 gap-2">
      <ScrubInput
        label="Zoom"
        defaultValue={1.5}
        min={0}
        max={8}
        step={0.25}
        fineStep={0.05}
        coarseStep={1}
        precision={2}
        pixelsPerStep={6}
        unit="x"
      />
      <ScrubInput
        label="Delay"
        defaultValue={300}
        min={0}
        max={5000}
        step={50}
        fineStep={10}
        coarseStep={500}
        pixelsPerStep={4}
        track={false}
        unit="ms"
      />
    </div>
  )
}
