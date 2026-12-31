import { CopyIcon, GlobalIcon, MagnifierIcon } from "@solar-icons/react/linear"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { KbdGroup } from "@/components/ui/kbd"

export default function InputGroupAddonsDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <InputGroup>
        <InputGroupInput placeholder="Search or ask" aria-label="Search" />
        <InputGroupAddon>
          <MagnifierIcon />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <KbdGroup keys={["mod", "K"]} />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput defaultValue="acme-docs" aria-label="Subdomain" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.example.site</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          readOnly
          defaultValue="https://acme.example.site/docs"
          aria-label="Public link"
        />
        <InputGroupAddon>
          <GlobalIcon />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Copy link">
            <CopyIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
