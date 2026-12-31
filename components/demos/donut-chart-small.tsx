import { DonutChart } from "@/components/arc/donut-chart/donut-chart"

const goals = [
  { label: "Rama 9", done: 82 },
  { label: "Ari", done: 64 },
  { label: "Chiang Mai", done: 97 },
]

export default function DonutChartSmallDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      {goals.map((goal) => (
        <div key={goal.label} className="flex flex-col items-center gap-2">
          <DonutChart
            label={`${goal.label}, monthly goal`}
            totalLabel="goal"
            size={148}
            thickness={10}
            legend={false}
            defaultActiveKey="done"
            groupBelow={0}
            data={[
              { key: "done", label: "Reached", value: goal.done },
              {
                key: "left",
                label: "To go",
                value: 100 - goal.done,
                color: "var(--muted)",
              },
            ]}
          />
          <p className="text-sm font-medium">{goal.label}</p>
        </div>
      ))}
    </div>
  )
}
