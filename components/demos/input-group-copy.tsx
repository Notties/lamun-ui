"use client"

import * as React from "react"
import { LinkIcon } from "@solar-icons/react/linear"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

const url = "https://example.com/invite/8F2K"

export default function InputGroupCopyDemo() {
  const [copied, setCopied] = React.useState(false)

  async function copy() {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <InputGroup className="max-w-sm">
      <InputGroupAddon>
        <LinkIcon />
      </InputGroupAddon>
      <InputGroupInput readOnly value={url} aria-label="Invite link" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton variant="secondary" onClick={copy}>
          {copied ? "Copied" : "Copy"}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
