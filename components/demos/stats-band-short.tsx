import { StatsBand } from "@/components/arc/blocks/stats-band/stats-band"

export default function StatsBandShortDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <StatsBand
        layout="divided"
        stats={[
          {
            value: 24,
            label: "Countries",
            detail: "Shipping today",
            context: "Up from 18",
          },
          {
            value: 4.9,
            decimals: 1,
            label: "Average rating",
            detail: "From 1,280 reviews",
            context: "Out of 5",
          },
        ]}
      />
    </div>
  )
}
