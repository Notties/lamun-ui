"use client"

import * as React from "react"
import { PrinterIcon, UserIcon } from "@solar-icons/react/linear"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

const people = ["Maya Chen", "Leo Park", "Sara Ruiz"]

export default function CommandStepsDemo() {
  const [page, setPage] = React.useState("actions")
  const [search, setSearch] = React.useState("")
  const [done, setDone] = React.useState("")

  function open(next: string) {
    setPage(next)
    setSearch("")
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Command
        className="h-auto shadow-popover"
        onKeyDown={(event) => {
          if (event.key === "Backspace" && !search) open("actions")
        }}
      >
        <CommandInput
          value={search}
          onValueChange={setSearch}
          placeholder={page === "people" ? "Assign to" : "What do you want to do?"}
        />
        <CommandList>
          <CommandEmpty>Nothing found.</CommandEmpty>
          {page === "actions" ? (
            <CommandGroup heading="Order 1042">
              <CommandItem onSelect={() => open("people")}>
                <UserIcon />
                Assign to…
              </CommandItem>
              <CommandItem onSelect={() => setDone("Printing the receipt")}>
                <PrinterIcon />
                Print the receipt
              </CommandItem>
            </CommandGroup>
          ) : (
            <CommandGroup heading="People">
              {people.map((name) => (
                <CommandItem
                  key={name}
                  onSelect={() => {
                    setDone(`Assigned to ${name}`)
                    open("actions")
                  }}
                >
                  <Avatar size="xs">
                    <AvatarFallback>{name[0]}</AvatarFallback>
                  </Avatar>
                  {name}
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </CommandList>
      </Command>
      <p className="text-center text-xs text-muted-foreground" aria-live="polite">
        {done || "Nothing done yet"}
      </p>
    </div>
  )
}
