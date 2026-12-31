"use client"

import * as React from "react"
import { CloseIcon, MagnifierIcon } from "@solar-icons/react/linear"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"

export default function InputGroupClearDemo() {
  const [query, setQuery] = React.useState("Bangkok")

  return (
    <InputGroup className="max-w-xs">
      <InputGroupAddon>
        <MagnifierIcon />
      </InputGroupAddon>
      <InputGroupInput
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search orders"
        aria-label="Search orders"
      />
      <InputGroupAddon align="inline-end">
        {query ? (
          <InputGroupButton
            size="icon-xs"
            aria-label="Clear"
            onClick={() => setQuery("")}
          >
            <CloseIcon />
          </InputGroupButton>
        ) : (
          <Kbd>/</Kbd>
        )}
      </InputGroupAddon>
    </InputGroup>
  )
}
