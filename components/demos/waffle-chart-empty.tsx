import { WaffleChart } from "@/components/arc/waffle-chart/waffle-chart"

export default function WaffleChartEmptyDemo() {
  return (
    <div className="w-52">
      <WaffleChart label="Seats at 21:00" data={[]} emptyLabel="Sales open on Friday" />
    </div>
  )
}
