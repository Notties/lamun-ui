import { RulerIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export default function PopoverFormDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">
          <RulerIcon data-icon="inline-start" />
          Page size
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <div className="grid grid-cols-[1fr_7rem] items-center gap-3">
          <Label htmlFor="popover-width">Width</Label>
          <Input id="popover-width" defaultValue="210 mm" />
          <Label htmlFor="popover-height">Height</Label>
          <Input id="popover-height" defaultValue="297 mm" />
        </div>
      </PopoverContent>
    </Popover>
  )
}
