import { WaveText } from "@/components/arc/wave-text/wave-text"

export default function WaveTextVariantsDemo() {
  return (
    <div className="flex flex-col items-center gap-6 text-2xl font-medium">
      <WaveText text="Rolling wave" variant="wave" trigger="hover" />
      <WaveText text="Scattered letters" variant="scatter" trigger="hover" />
    </div>
  )
}
