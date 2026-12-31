import { LineChart } from "@/components/arc/line-chart/line-chart"

const signups = [120, 142, 131, 158, 149, 176, 190, 184, 205, 221, 214, 238]
const previous = [98, 104, 110, 109, 118, 121, 130, 128, 137, 141, 150, 152]

const data = signups.map((value, index) => ({
  key: `2026-09-${String(index + 1).padStart(2, "0")}`,
  label: `Sep ${index + 1}`,
  axisLabel: index % 3 === 0 ? `Sep ${index + 1}` : undefined,
  values: { signups: value, previous: previous[index] },
}))

export default function LineChartDemo() {
  return (
    <div className="w-full">
      <LineChart
        label="Signups"
        data={data}
        series={[
          { key: "signups", label: "This period" },
          { key: "previous", label: "Previous period", dashed: true },
        ]}
      />
    </div>
  )
}
