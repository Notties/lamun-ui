import { WaffleChart } from "@/components/arc/waffle-chart/waffle-chart"

export default function WaffleChartSmallDemo() {
  return (
    <div className="w-full max-w-lg">
      <WaffleChart
        label="Seats"
        rows={5}
        columns={10}
        accentKey="taken"
        unit="seats"
        data={[
          { key: "free", label: "Free", value: 18 },
          { key: "taken", label: "Taken", value: 32 },
        ]}
      />
    </div>
  )
}
