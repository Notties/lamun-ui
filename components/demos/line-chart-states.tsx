import { LineChart } from "@/components/arc/line-chart/line-chart"

const series = [{ key: "visits", label: "Visits" }]

export default function LineChartStatesDemo() {
  return (
    <div className="grid w-full gap-6 sm:grid-cols-2">
      <LineChart label="Loading" data={[]} series={series} loading height={140} />
      <LineChart
        label="Empty"
        data={[]}
        series={series}
        height={140}
        emptyLabel="No visits this week"
      />
    </div>
  )
}
