import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export default function TooltipDisabledDemo() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span tabIndex={0} className="rounded-md">
          <Button disabled>Publish</Button>
        </span>
      </TooltipTrigger>
      <TooltipContent>Only owners can publish</TooltipContent>
    </Tooltip>
  )
}
