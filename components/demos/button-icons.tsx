import { MenuDotsIcon } from "@solar-icons/react/bold"
import {
  AddIcon,
  AltArrowDownIcon,
  LinkIcon,
  StarIcon,
} from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function ButtonIconsDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button>
        <AddIcon data-icon="inline-start" />
        New page
      </Button>
      <Button variant="outline">
        Light
        <AltArrowDownIcon data-icon="inline-end" className="size-3 text-icon" />
      </Button>
      <Button variant="ghost">Share</Button>
      <Button variant="ghost" size="icon" aria-label="Copy link">
        <LinkIcon />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Add to favorites">
        <StarIcon />
      </Button>
      <Button variant="ghost" size="icon" aria-label="More actions">
        <MenuDotsIcon />
      </Button>
      <Button disabled>
        <Spinner data-icon="inline-start" />
        Saving
      </Button>
    </div>
  )
}
