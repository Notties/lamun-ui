import { SlopeChart } from "@/components/arc/slope-chart/slope-chart"

export default function SlopeChartEmptyDemo() {
  return (
    <div className="w-full max-w-lg">
      <SlopeChart
        label="Share of sales"
        startLabel="2026"
        endLabel="2027"
        data={[]}
        emptyLabel="Comes back when 2027 has numbers"
      />
    </div>
  )
}
