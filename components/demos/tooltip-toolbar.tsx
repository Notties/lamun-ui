"use client"

import {
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { KbdGroup } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const tools = [
  { name: "Bold", keys: ["mod", "B"], icon: TextBoldIcon },
  { name: "Italic", keys: ["mod", "I"], icon: TextItalicIcon },
  { name: "Underline", keys: ["mod", "U"], icon: TextUnderlineIcon },
]

export default function TooltipToolbarDemo() {
  return (
    <TooltipProvider>
      <div className="flex gap-1 rounded-lg bg-card p-1 ring-1 ring-border">
        {tools.map(({ name, keys, icon: Icon }) => (
          <Tooltip key={name}>
            <TooltipTrigger asChild>
              <Button size="icon-sm" variant="ghost" aria-label={name}>
                <Icon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {name}
              <KbdGroup keys={keys} />
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}
