import { PanelLeftIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function KbdDemo() {
  return (
    <div className="flex flex-col items-center gap-5">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        Search the workspace <KbdGroup keys={["mod", "K"]} />
      </p>
      <div className="flex items-center gap-3">
        <Kbd>Esc</Kbd>
        <Kbd>Enter</Kbd>
        <KbdGroup keys={["mod", "shift", "L"]} />
      </div>
      <div className="flex items-center gap-2">
        <Button>
          Save
          <KbdGroup keys={["mod", "S"]} />
        </Button>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close sidebar"
              className="text-icon"
            >
              <PanelLeftIcon />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            Close sidebar <KbdGroup keys={["mod", "\\"]} />
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  )
}
