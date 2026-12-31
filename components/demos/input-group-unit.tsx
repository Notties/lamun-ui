"use client"

import * as React from "react"
import { AltArrowDownIcon } from "@solar-icons/react/linear"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

const units = ["kg", "g", "lb"]

export default function InputGroupUnitDemo() {
  const [unit, setUnit] = React.useState("kg")

  return (
    <InputGroup className="max-w-44">
      <InputGroupInput inputMode="decimal" defaultValue="12.5" aria-label="Weight" />
      <InputGroupAddon align="inline-end">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <InputGroupButton aria-label={`Unit, ${unit}`}>
              {unit}
              <AltArrowDownIcon className="size-3" />
            </InputGroupButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-28 min-w-28">
            <DropdownMenuRadioGroup value={unit} onValueChange={setUnit}>
              {units.map((unit) => (
                <DropdownMenuRadioItem key={unit} value={unit}>
                  {unit}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </InputGroupAddon>
    </InputGroup>
  )
}
