"use client"

import * as React from "react"

import { ComparisonTable } from "@/components/arc/blocks/comparison-table/comparison-table"

const columns = [
  { id: "new", name: "Printer X2", caption: "฿4,900", highlight: true },
  { id: "old", name: "Printer X1", caption: "฿3,200" },
  { id: "mini", name: "Printer Mini", caption: "฿2,400" },
]
const sections = [
  {
    id: "all",
    title: "Specs",
    rows: [
      {
        id: "speed",
        feature: "Speed",
        values: { new: "200 mm/s", old: "120 mm/s", mini: "80 mm/s" },
      },
      {
        id: "width",
        feature: "Paper width",
        values: { new: "80 mm", old: "80 mm", mini: "58 mm" },
      },
      { id: "usb", feature: "USB", values: { new: true, old: true, mini: true } },
      { id: "wifi", feature: "Wi-Fi", values: { new: true, old: false, mini: false } },
    ],
  },
]

export default function ComparisonTableOutsideDemo() {
  const [only, setOnly] = React.useState(true)
  const [other, setOther] = React.useState("old")

  return (
    <div className="flex w-full flex-col gap-4">
      <p className="text-center text-sm text-muted-foreground" role="status">
        {only ? "Only what differs" : "Every line"}, next to{" "}
        {columns.find((column) => column.id === other)?.name}
      </p>
      <div className="w-full overflow-clip rounded-xl bg-background px-4 ring-1 ring-border">
        <ComparisonTable
          title="Which printer?"
          description="Prices include tax."
          columns={columns}
          sections={sections}
          differencesOnly={only}
          onDifferencesOnlyChange={setOnly}
          compareWith={other}
          onCompareWithChange={setOther}
          stackBelow={900}
        />
      </div>
    </div>
  )
}
