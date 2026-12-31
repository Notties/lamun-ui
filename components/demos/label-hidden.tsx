import { MagnifierIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LabelHiddenDemo() {
  return (
    <div className="flex w-full max-w-xs items-center gap-2">
      <Label htmlFor="label-hidden-search" className="sr-only">
        Search customers
      </Label>
      <Input id="label-hidden-search" type="search" placeholder="Search customers" />
      <Button variant="outline" size="icon" aria-label="Search">
        <MagnifierIcon />
      </Button>
    </div>
  )
}
