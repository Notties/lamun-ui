import { WaffleChart } from "@/components/arc/waffle-chart/waffle-chart"

const mix = [
  { key: "gas", label: "Gas", value: 118 },
  { key: "coal", label: "Coal", value: 38 },
  { key: "renewable", label: "Renewables", value: 24 },
  { key: "other", label: "Other", value: 9 },
]

export default function WaffleChartDemo() {
  return (
    <div className="w-full max-w-lg">
      <WaffleChart data={mix} label="Electricity by source" unit="TWh" />
    </div>
  )
}
