import { ActivityHeatmap } from "@/components/arc/activity-heatmap/activity-heatmap"

const days = Array.from({ length: 273 }, (_, index) => ({
  date: new Date(Date.UTC(2026, 0, 1 + index)).toISOString().slice(0, 10),
  count: (index * 17 + (index % 13)) % 9,
}))

export default function ActivityHeatmapWordsDemo() {
  return (
    <div className="w-full">
      <ActivityHeatmap
        days={days}
        label="Orders packed"
        period="Jan to Sep 2026"
        unit={{ one: "order", other: "orders" }}
        thresholds={[2, 4, 7]}
        weekStartsOn={1}
      />
    </div>
  )
}
