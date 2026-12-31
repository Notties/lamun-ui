import { MenuDotsIcon } from "@solar-icons/react/bold"
import {
  AddIcon,
  LinkIcon,
  PanelLeftIcon,
  StarIcon,
} from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { KbdGroup } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const actions = [
  { label: "Close sidebar", shortcut: ["mod", "\\"], icon: PanelLeftIcon },
  { label: "New page", shortcut: ["mod", "N"], icon: AddIcon },
  { label: "Copy link", shortcut: ["alt", "shift", "L"], icon: LinkIcon },
  { label: "Add to Favorites", shortcut: null, icon: StarIcon },
  { label: "Style, export and more", shortcut: null, icon: MenuDotsIcon },
]

export default function TooltipDemo() {
  return (
    <div className="flex items-center gap-1">
      {actions.map(({ label, shortcut, icon: Icon }) => (
        <Tooltip key={label}>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label={label}
              className="text-icon hover:text-foreground"
            >
              <Icon />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            {label}
            {shortcut && <KbdGroup keys={shortcut} />}
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}
