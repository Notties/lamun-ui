import { DonutChart } from "@/components/arc/donut-chart/donut-chart"

export default function DonutChartEmptyDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-10">
      <DonutChart
        label="Storage"
        size={140}
        thickness={10}
        legend={false}
        unit="GB"
        data={[
          { key: "used", label: "Used", value: 36 },
          { key: "free", label: "Free", value: 14 },
        ]}
      />
      <DonutChart
        label="Returns"
        size={140}
        thickness={10}
        data={[]}
        emptyLabel="No returns"
      />
    </div>
  )
}
