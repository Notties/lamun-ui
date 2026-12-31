"use client"

import * as React from "react"

import { ChipGroup } from "@/components/arc/chip-group/chip-group"

export default function ChipGroupSingleDemo() {
  const [sort, setSort] = React.useState(["newest"])

  return (
    <ChipGroup
      label="Sort by"
      multiple={false}
      value={sort}
      onValueChange={setSort}
      options={[
        { value: "newest", label: "Newest" },
        { value: "price", label: "Price" },
        { value: "rating", label: "Rating" },
      ]}
    />
  )
}
