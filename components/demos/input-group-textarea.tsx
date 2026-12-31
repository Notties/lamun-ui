import { PaperclipIcon } from "@solar-icons/react/linear"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"

export default function InputGroupTextareaDemo() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupTextarea placeholder="Write a reply" aria-label="Reply" />
      <InputGroupAddon align="block-end">
        <InputGroupButton size="icon-xs" aria-label="Attach a file">
          <PaperclipIcon />
        </InputGroupButton>
        <InputGroupButton variant="default" size="sm" className="ml-auto">
          Send
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
