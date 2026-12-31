import { Gauge } from "@/components/arc/gauge/gauge"

const limits = [
  { from: 0, tone: "success" as const, label: "Fine" },
  { from: 60, tone: "warning" as const, label: "Busy" },
  { from: 85, tone: "danger" as const, label: "Full" },
]

export default function GaugeRowDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      <Gauge label="Tables" value={48} detail="12 of 25 taken" thresholds={limits} />
      <Gauge label="Kitchen" value={72} detail="18 orders waiting" thresholds={limits} />
      <Gauge label="Parking" value={95} detail="1 space left" thresholds={limits} />
    </div>
  )
}
