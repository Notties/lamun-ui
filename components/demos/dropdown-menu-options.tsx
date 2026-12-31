"use client"

import * as React from "react"
import { AltArrowDownIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function DropdownMenuOptionsDemo() {
  const [font, setFont] = React.useState("default")
  const [fullWidth, setFullWidth] = React.useState(false)
  const [smallText, setSmallText] = React.useState(false)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          Page style
          <AltArrowDownIcon data-icon="inline-end" className="size-3 text-icon" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Font</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={font} onValueChange={setFont}>
          <DropdownMenuRadioItem value="default">Default</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="serif">Serif</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="mono">Mono</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem
          checked={smallText}
          onCheckedChange={setSmallText}
        >
          Small text
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={fullWidth}
          onCheckedChange={setFullWidth}
        >
          Full width
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
