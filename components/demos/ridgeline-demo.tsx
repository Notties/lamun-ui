import { Ridgeline } from "@/components/arc/ridgeline/ridgeline"

// 80 samples around a center; the skew gives each region its own tail.
const samples = (center: number, spread: number) =>
  Array.from({ length: 80 }, (_, index) => {
    const step = ((index * 37) % 80) / 80 - 0.5
    return Math.round(center + spread * (step + step * step * step * 6))
  })

const regions = [
  { id: "bkk", label: "BKK", values: samples(42, 30) },
  { id: "sin", label: "SIN", values: samples(58, 34) },
  { id: "fra", label: "FRA", values: samples(96, 52) },
  { id: "iad", label: "IAD", values: samples(124, 60) },
]

export default function RidgelineDemo() {
  return (
    <div className="w-full">
      <Ridgeline series={regions} label="API latency by region, in ms" />
    </div>
  )
}
