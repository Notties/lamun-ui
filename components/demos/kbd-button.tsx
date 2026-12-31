import { MagnifierIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function KbdButtonDemo() {
  return (
    <div className="flex w-full max-w-sm items-center gap-2">
      <InputGroup>
        <InputGroupAddon>
          <MagnifierIcon />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search" aria-label="Search" />
        <InputGroupAddon align="inline-end">
          <KbdGroup keys={["mod", "K"]} />
        </InputGroupAddon>
      </InputGroup>
      <Button>
        New<Kbd>N</Kbd>
      </Button>
    </div>
  )
}
