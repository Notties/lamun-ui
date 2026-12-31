import { Ridgeline } from "@/components/arc/ridgeline/ridgeline"

export default function RidgelineEmptyDemo() {
  return (
    <div className="w-full">
      <Ridgeline label="Waiting time" series={[]} emptyLabel="Counting starts tomorrow" />
    </div>
  )
}
