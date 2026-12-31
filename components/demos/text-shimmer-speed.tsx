import { TextShimmer } from "@/components/arc/text-shimmer/text-shimmer"

export default function TextShimmerSpeedDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <TextShimmer duration={1}>Checking</TextShimmer>
      <TextShimmer as="h3" duration={3} className="text-xl font-medium">
        Building your report
      </TextShimmer>
    </div>
  )
}
