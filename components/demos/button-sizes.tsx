import { MenuDotsIcon } from "@solar-icons/react/bold"
import { AddIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"

export default function ButtonSizesDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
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
        <Button variant="ghost" size="icon" aria-label="More actions">
          <MenuDotsIcon />
        </Button>
      </div>
    </div>
  )
}
