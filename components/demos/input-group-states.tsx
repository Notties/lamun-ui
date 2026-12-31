import { LockIcon } from "@solar-icons/react/linear"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"

export default function InputGroupStatesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <InputGroup>
        <InputGroupInput defaultValue="acme-docs" aria-label="Checking" />
        <InputGroupAddon align="inline-end">
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput defaultValue="acme" aria-label="Taken" aria-invalid />
        <InputGroupAddon align="inline-end">
          <InputGroupText>Taken</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup data-disabled>
        <InputGroupInput placeholder="Not available" aria-label="Disabled" disabled />
        <InputGroupAddon>
          <LockIcon />
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
