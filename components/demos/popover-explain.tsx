import { InfoCircleIcon } from "@solar-icons/react/linear"

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export default function PopoverExplainDemo() {
  return (
    <div className="flex items-center gap-1.5 text-sm">
      <span className="text-2xl font-medium tabular-nums">72%</span>
      <Popover>
        <PopoverTrigger
          aria-label="How this is worked out"
          className="rounded-full text-icon hover:text-foreground"
        >
          <InfoCircleIcon className="size-4" />
        </PopoverTrigger>
        <PopoverContent side="top" className="w-64">
          <PopoverTitle>Orders on time</PopoverTitle>
          <PopoverDescription>
            Orders that arrived on the promised day or before, out of all that arrived
            this month.
          </PopoverDescription>
          <a href="#guide" className="text-link hover:underline">
            How we count
          </a>
        </PopoverContent>
      </Popover>
    </div>
  )
}
