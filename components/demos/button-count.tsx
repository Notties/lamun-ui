import { BellIcon, FilterIcon, InboxIcon } from "@solar-icons/react/linear"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function ButtonCountDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="outline">
        <FilterIcon data-icon="inline-start" />
        Filters<Badge variant="info">3</Badge>
      </Button>
      <Button variant="ghost">
        <InboxIcon data-icon="inline-start" />
        Inbox<Badge>12</Badge>
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="relative"
        aria-label="Notifications, 4 new"
      >
        <BellIcon />
        <span className="absolute top-2 right-2 size-2 rounded-full bg-destructive ring-2 ring-card" />
      </Button>
    </div>
  )
}
