import * as React from "react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

function Plan(props: React.ComponentProps<typeof SelectTrigger>) {
  return (
    <Select defaultValue="team">
      <SelectTrigger {...props}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="team">Team</SelectItem>
        <SelectItem value="business">Business</SelectItem>
      </SelectContent>
    </Select>
  )
}

export default function SelectStatesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Plan aria-label="Default" />
      <Plan aria-label="Small" size="sm" />
      <Plan aria-label="Invalid" aria-invalid />
      <Plan aria-label="Disabled" disabled />
    </div>
  )
}
