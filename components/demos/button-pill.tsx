import { MenuDotsIcon } from "@solar-icons/react/bold"
import { AddIcon, PlaneIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"

export default function ButtonPillDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="outline" size="icon-xs" aria-label="Add">
        <AddIcon />
      </Button>
      <Button variant="outline" size="icon-sm" aria-label="Add">
        <AddIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Add">
        <AddIcon />
      </Button>
      <Button variant="outline" size="icon-lg" aria-label="Add">
        <AddIcon />
      </Button>
      <Button size="icon" className="rounded-full" aria-label="Send">
        <PlaneIcon />
      </Button>
      <Button variant="secondary" size="icon" className="rounded-full" aria-label="More">
        <MenuDotsIcon />
      </Button>
    </div>
  )
}
