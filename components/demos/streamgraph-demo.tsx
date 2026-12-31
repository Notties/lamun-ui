import { Streamgraph } from "@/components/arc/streamgraph/streamgraph"

const series = [
  { key: "bugs", label: "Bugs" },
  { key: "billing", label: "Billing" },
  { key: "onboarding", label: "Onboarding" },
]

const data = Array.from({ length: 24 }, (_, week) => ({
  key: `w${week + 1}`,
  label: `Week ${week + 1}`,
  axisLabel: week % 6 === 0 ? `Week ${week + 1}` : undefined,
  values: {
    bugs: Math.round(40 + 22 * Math.sin(week / 3)),
    billing: Math.round(26 + 14 * Math.cos(week / 4)),
    onboarding: Math.round(18 + week * 1.4 + 8 * Math.sin(week / 2)),
  },
}))

export default function StreamgraphDemo() {
  return (
    <div className="w-full">
      <Streamgraph
        data={data}
        series={series}
        label="Support tickets by topic"
        unit="tickets"
        categoryLabel="Week"
      />
    </div>
  )
}
