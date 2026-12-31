import { BoxIcon, CardIcon } from "@solar-icons/react/linear"

import { Timeline } from "@/components/arc/timeline/timeline"

export default function TimelineOpenDemo() {
  return (
    <div className="w-full max-w-md">
      <Timeline
        label="Order 1042"
        timeZone="Asia/Bangkok"
        now={Date.UTC(2026, 8, 22, 10)}
        defaultExpanded={["ship"]}
        events={[
          {
            id: "ship",
            at: "2026-09-22T03:20:00Z",
            title: "Shipped",
            tone: "success",
            icon: <BoxIcon />,
            detail: "Kerry Express, 2 boxes",
          },
          {
            id: "paid",
            at: "2026-09-21T08:05:00Z",
            actor: "Maya",
            title: "paid ฿1,284",
            icon: <CardIcon />,
          },
        ]}
      />
    </div>
  )
}
