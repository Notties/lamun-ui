"use client"

import { Sparkline } from "@/components/arc/sparkline/sparkline"

export default function SparklineCardDemo() {
  return (
    <div className="grid w-full max-w-lg gap-3 sm:grid-cols-2">
      <div className="rounded-lg bg-card p-4 ring-1 ring-border">
        <Sparkline
          label="Sales"
          value="฿126,900"
          change="+9%"
          tone="success"
          width={200}
          height={64}
          data={[14200, 16800, 15100, 18900, 17600, 21800, 22500]}
          labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          formatValue={(value) => `฿${value.toLocaleString("en-US")}`}
        />
      </div>
      <div className="rounded-lg bg-card p-4 ring-1 ring-border">
        <Sparkline
          label="Waiting time"
          value="6 min"
          change="+2 min"
          tone="warning"
          width={200}
          height={64}
          data={[4, 4, 5, 4, 6, 7, 6]}
          labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          formatValue={(value) => `${value} min`}
        />
      </div>
    </div>
  )
}
