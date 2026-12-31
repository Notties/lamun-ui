"use client"

import * as React from "react"

import { Combobox } from "@/components/arc/combobox/combobox"

const timezones = [
  { value: "ict", label: "Indochina", keywords: ["bangkok", "กรุงเทพ"] },
  { value: "utc", label: "UTC" },
  { value: "cet", label: "Central European", keywords: ["zurich", "berlin"] },
  { value: "pst", label: "Pacific", keywords: ["san francisco"] },
]

export default function ComboboxDemo() {
  const [zone, setZone] = React.useState("ict")

  return (
    <div className="w-full max-w-xs">
      <Combobox label="Time zone" options={timezones} value={zone} onValueChange={setZone} />
    </div>
  )
}
