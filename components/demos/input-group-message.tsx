"use client"

import * as React from "react"
import { CloseIcon, PaperclipIcon } from "@solar-icons/react/linear"

import { Badge } from "@/components/ui/badge"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"

export default function InputGroupMessageDemo() {
  const [files, setFiles] = React.useState(["quote-1042.pdf", "floor-plan.png"])

  return (
    <InputGroup className="max-w-md">
      {files.length > 0 && (
        <InputGroupAddon align="block-start" className="flex-wrap">
          {files.map((file) => (
            <Badge key={file} variant="secondary">
              <PaperclipIcon />
              {file}
              <button
                type="button"
                aria-label={`Remove ${file}`}
                onClick={() => setFiles(files.filter((name) => name !== file))}
              >
                <CloseIcon className="size-3" />
              </button>
            </Badge>
          ))}
        </InputGroupAddon>
      )}
      <InputGroupTextarea placeholder="Write a message" aria-label="Message" />
      <InputGroupAddon align="block-end">
        <InputGroupButton size="icon-sm" aria-label="Attach a file">
          <PaperclipIcon />
        </InputGroupButton>
        <InputGroupButton size="sm" variant="default" className="ml-auto">
          Send
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
