"use client"

import { ComparisonTable } from "@/components/arc/blocks/comparison-table/comparison-table"

const columns = [
  { id: "ours", name: "Northwind", caption: "฿350 per seat", highlight: true },
  { id: "suite", name: "Legacy suite", caption: "฿840 per seat" },
  { id: "sheets", name: "Spreadsheets", caption: "Free" },
]

const sections = [
  {
    id: "planning",
    title: "Planning",
    rows: [
      { id: "projects", feature: "Projects", values: { ours: "Unlimited", suite: "Up to 50", sheets: "Unlimited" } },
      { id: "timelines", feature: "Timelines", values: { ours: true, suite: true, sheets: false } },
      {
        id: "dependencies",
        feature: "Dependencies",
        hint: "Blocked work moves with its blocker",
        values: { ours: true, suite: { value: "partial" as const, note: "Add-on" }, sheets: false },
      },
    ],
  },
  {
    id: "security",
    title: "Security",
    rows: [
      { id: "sso", feature: "Single sign-on", values: { ours: true, suite: true, sheets: false } },
      { id: "audit", feature: "Audit log", values: { ours: true, suite: false, sheets: false } },
    ],
  },
]

export default function ComparisonTableDemo() {
  return (
    <div className="w-full overflow-clip rounded-xl bg-background px-4 ring-1 ring-border">
      <ComparisonTable
        title="How we compare"
        columns={columns}
        sections={sections}
        cta={{ label: "Start free trial", doneLabel: "Trial started" }}
      />
    </div>
  )
}
