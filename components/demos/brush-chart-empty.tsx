import { BrushChart } from "@/components/arc/brush-chart/brush-chart"

export default function BrushChartEmptyDemo() {
  return (
    <div className="w-full">
      <BrushChart data={[]} label="Visitors" emptyLabel="No visitors yet" />
    </div>
  )
}
