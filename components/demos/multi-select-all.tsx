"use client"

import * as React from "react"

import { MultiSelect } from "@/components/arc/multi-select/multi-select"
import { Button } from "@/components/ui/button"

const options = [
  { value: "rama9", label: "Rama 9" },
  { value: "asok", label: "Asok" },
  { value: "cnx", label: "Chiang Mai" },
  { value: "hkt", label: "Phuket" },
]

export default function MultiSelectAllDemo() {
  const [branches, setBranches] = React.useState(["rama9"])
  const all = branches.length === options.length

  return (
    <div className="flex w-full max-w-xs flex-col items-start gap-2">
      <div className="w-full">
        <MultiSelect
          label="Send the new prices to"
          value={branches}
          onValueChange={setBranches}
          options={options}
          maxVisible={2}
        />
      </div>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => setBranches(all ? [] : options.map(({ value }) => value))}
      >
        {all ? "Take them all off" : "Pick all 4"}
      </Button>
    </div>
  )
}
