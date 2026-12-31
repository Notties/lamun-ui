"use client"

import * as React from "react"
import { CheckIcon, ChevronsUpDownIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const branches = [
  "Asok",
  "Bang Na",
  "Chatuchak",
  "Don Mueang",
  "Ekkamai",
  "Huai Khwang",
  "Lat Phrao",
  "Rama 9",
  "Thong Lo",
]

export default function CommandPopoverDemo() {
  const [open, setOpen] = React.useState(false)
  const [branch, setBranch] = React.useState("Rama 9")

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-48 justify-between">
          {branch}
          <ChevronsUpDownIcon data-icon="inline-end" className="size-3.5 text-icon" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-56 p-0">
        <Command>
          <CommandInput placeholder="Find a branch" />
          <CommandList className="max-h-52">
            <CommandEmpty>No branch by that name.</CommandEmpty>
            <CommandGroup>
              {branches.map((name) => (
                <CommandItem
                  key={name}
                  onSelect={() => {
                    setBranch(name)
                    setOpen(false)
                  }}
                >
                  {name}
                  {name === branch && <CheckIcon className="ml-auto" />}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
