import { QuestionCircleIcon } from "@solar-icons/react/linear"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function LabelHintDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <div className="flex items-center gap-1.5">
        <Label htmlFor="label-hint-sku">SKU</Label>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger aria-label="What's a SKU?" className="rounded-full text-icon">
              <QuestionCircleIcon className="size-4" />
            </TooltipTrigger>
            <TooltipContent>Your own code for a product, like TEA-250.</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <Input id="label-hint-sku" defaultValue="TEA-250" />
    </div>
  )
}
