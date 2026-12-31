"use client"

import * as React from "react"

import { ChipGroup } from "@/components/arc/chip-group/chip-group"

const topics = ["Design", "Motion", "Code", "Research", "Writing", "Brand"]

export default function ChipGroupDemo() {
  const [selected, setSelected] = React.useState(["design"])

  return (
    <ChipGroup
      label="Topics"
      value={selected}
      onValueChange={setSelected}
      maxVisible={4}
      options={topics.map((topic) => ({ value: topic.toLowerCase(), label: topic }))}
    />
  )
}
