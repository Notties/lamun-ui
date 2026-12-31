import { SlopeChart } from "@/components/arc/slope-chart/slope-chart"

export default function SlopeChartFallsDemo() {
  return (
    <div className="w-full max-w-lg">
      <SlopeChart
        label="Open tickets"
        startLabel="May"
        endLabel="June"
        ranks={false}
        data={[
          { key: "app", label: "App", start: 64, end: 31 },
          { key: "web", label: "Web", start: 42, end: 47 },
          { key: "billing", label: "Billing", start: 18, end: 12 },
        ]}
      />
    </div>
  )
}
