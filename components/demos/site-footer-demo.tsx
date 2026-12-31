"use client"

import * as React from "react"
import { LayersIcon } from "@solar-icons/react/linear"

import { SiteFooter } from "@/components/arc/blocks/site-footer/site-footer"
import SegmentedControl from "@/components/arc/segmented-control/segmented-control"

const columns = [
  { title: "Product", links: [{ label: "Features" }, { label: "Pricing" }, { label: "Changelog" }] },
  { title: "Resources", links: [{ label: "Guides" }, { label: "API" }, { label: "Status", external: true }] },
  { title: "Company", links: [{ label: "About" }, { label: "Careers" }, { label: "Contact" }] },
]

export default function SiteFooterDemo() {
  const [variant, setVariant] = React.useState<"columns" | "minimal">("columns")

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <SegmentedControl
        label="Footer layout"
        options={[
          { value: "columns", label: "Columns" },
          { value: "minimal", label: "Minimal" },
        ]}
        value={variant}
        onValueChange={(value) => setVariant(value as typeof variant)}
      />
      <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
        <SiteFooter
          variant={variant}
          brand={{ name: "Northwind", mark: <LayersIcon className="size-5" /> }}
          tagline="Plan, build and ship in one place."
          columns={columns}
          year={2026}
        />
      </div>
    </div>
  )
}
