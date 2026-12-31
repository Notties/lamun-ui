import { DonutChart } from "@/components/arc/donut-chart/donut-chart"

export default function DonutChartDemo() {
  return (
    <div className="w-full max-w-md">
      <DonutChart
        label="Visits by source"
        unit="visits"
        data={[
          { key: "search", label: "Search", value: 4210 },
          { key: "direct", label: "Direct", value: 2380 },
          { key: "social", label: "Social", value: 1190 },
          { key: "email", label: "Email", value: 640 },
        ]}
      />
    </div>
  )
}
