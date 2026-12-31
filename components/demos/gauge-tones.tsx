import { Gauge } from "@/components/arc/gauge/gauge"

export default function GaugeTonesDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-10">
      <Gauge label="Battery" value={84} tone="success" detail="6 hours left" />
      <Gauge
        label="API calls"
        value={460}
        max={500}
        tone="danger"
        detail="460 of 500 today"
      />
    </div>
  )
}
