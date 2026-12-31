"use client"

import * as React from "react"
import { CheckCircleIcon, UserRoundedIcon } from "@solar-icons/react/linear"

import { FilterMenu, FilterToggle } from "@/components/ui/filter-menu"

const statuses = [
  { value: "open", label: "Open", group: "Still going" },
  { value: "review", label: "In review", group: "Still going" },
  { value: "done", label: "Done", group: "Finished" },
  { value: "dropped", label: "Dropped", group: "Finished" },
]
const people = ["Maya Chen", "Leo Park", "Sara Ruiz", "Tom Hale"].map((name) => ({ value: name, label: name }))

export default function FilterMenuDemo() {
  const [status, setStatus] = React.useState(["open"])
  const [person, setPerson] = React.useState<string[]>([])
  const [mine, setMine] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <FilterMenu label="Status" icon={<CheckCircleIcon />} options={statuses} value={status} onValueChange={setStatus} />
      <FilterMenu label="Assigned to" icon={<UserRoundedIcon />} options={people} value={person} onValueChange={setPerson} />
      <FilterToggle pressed={mine} onPressedChange={setMine}>
        Sent by me
      </FilterToggle>
    </div>
  )
}
