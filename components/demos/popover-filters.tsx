"use client"

import * as React from "react"
import { FilterIcon } from "@solar-icons/react/linear"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

const statuses = ["Paid", "Waiting", "Refunded"]

export default function PopoverFiltersDemo() {
  const [open, setOpen] = React.useState(false)
  const [applied, setApplied] = React.useState(["Paid"])
  const [draft, setDraft] = React.useState(applied)

  function apply(next: string[]) {
    setApplied(next)
    setOpen(false)
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setDraft(applied)
        setOpen(next)
      }}
    >
      <PopoverTrigger asChild>
        <Button variant="outline">
          <FilterIcon data-icon="inline-start" />
          Filters{applied.length > 0 && <Badge variant="info">{applied.length}</Badge>}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-64">
        <PopoverHeader>
          <PopoverTitle>Status</PopoverTitle>
        </PopoverHeader>
        {statuses.map((status) => (
          <Field key={status} orientation="horizontal">
            <Checkbox
              id={`popover-filters-${status}`}
              checked={draft.includes(status)}
              onCheckedChange={(checked) =>
                setDraft(
                  checked ? [...draft, status] : draft.filter((name) => name !== status)
                )
              }
            />
            <FieldLabel htmlFor={`popover-filters-${status}`} className="font-normal">
              {status}
            </FieldLabel>
          </Field>
        ))}
        <div className="flex justify-between pt-2">
          <Button size="sm" variant="ghost" onClick={() => apply([])}>
            Clear
          </Button>
          <Button size="sm" onClick={() => apply(draft)}>
            Apply
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
