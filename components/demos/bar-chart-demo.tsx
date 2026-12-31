import { BarChart } from "@/components/arc/bar-chart/bar-chart"

const week = [
  { key: "2026-09-14", label: "Mon, Sep 14", axisLabel: "M", value: 32 },
  { key: "2026-09-15", label: "Tue, Sep 15", axisLabel: "T", value: 48 },
  { key: "2026-09-16", label: "Wed, Sep 16", axisLabel: "W", value: 27 },
  { key: "2026-09-17", label: "Thu, Sep 17", axisLabel: "T", value: 54 },
  { key: "2026-09-18", label: "Fri, Sep 18", axisLabel: "F", value: 41 },
  { key: "2026-09-19", label: "Sat, Sep 19", axisLabel: "S", value: 63 },
  { key: "2026-09-20", label: "Sun, Sep 20", axisLabel: "S", value: 38 },
]

export default function BarChartDemo() {
  return (
    <div className="w-full max-w-md">
      <BarChart data={week} label="Active minutes" period="Sep 14–20, 2026" unit="min" />
    </div>
  )
}
