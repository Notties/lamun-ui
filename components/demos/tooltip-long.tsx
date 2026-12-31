import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function TooltipLongDemo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Sync now</Button>
        </TooltipTrigger>
        <TooltipContent>
          Sends today&apos;s orders to the head office. It also happens by itself every
          night at 02:00.
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
