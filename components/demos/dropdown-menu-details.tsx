"use client"

import {
  AddIcon,
  BillCheckIcon,
  BillIcon,
  DocumentTextIcon,
} from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const kinds = [
  { name: "Quote", text: "A price, before they decide", icon: DocumentTextIcon },
  { name: "Invoice", text: "What they owe, with a due date", icon: BillIcon },
  { name: "Receipt", text: "Proof that they paid", icon: BillCheckIcon },
]

export default function DropdownMenuDetailsDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>
          <AddIcon data-icon="inline-start" />
          New document
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-72">
        {kinds.map(({ name, text, icon: Icon }) => (
          <DropdownMenuItem key={name} className="items-start py-2">
            <Icon className="mt-0.5" />
            <span className="flex flex-col">
              {name}
              <span className="text-xs text-muted-foreground">{text}</span>
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
