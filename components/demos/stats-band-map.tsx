import { StatsBand } from "@/components/arc/blocks/stats-band/stats-band"

export default function StatsBandMapDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <StatsBand
        layout="divided"
        stats={[
          {
            value: 9,
            label: "Cities we ship from",
            detail: "On three continents",
            context: "Two more in 2027",
            visual: {
              kind: "map",
              points: [
                [100.5, 13.75],
                [98.98, 18.79],
                [103.8, 1.35],
                [135.5, 34.7],
                [139.7, 35.7],
                [151.2, -33.9],
                [-0.1, 51.5],
                [8.7, 50.1],
                [-74, 40.7],
              ],
            },
          },
          {
            value: 2.1,
            decimals: 1,
            suffix: " days",
            label: "Average delivery",
            detail: "Door to door",
            context: "Half a day faster than last year",
          },
        ]}
      />
    </div>
  )
}
