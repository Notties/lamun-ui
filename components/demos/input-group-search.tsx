import { MagnifierIcon } from "@solar-icons/react/linear"

import { Badge } from "@/components/ui/badge"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"

export default function InputGroupSearchDemo() {
  return (
    <InputGroup className="max-w-60">
      <InputGroupInput
        placeholder="Search settings"
        aria-label="Search settings"
      />
      <InputGroupAddon>
        <MagnifierIcon />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <Badge>Beta</Badge>
      </InputGroupAddon>
    </InputGroup>
  )
}
