"use client"

import * as React from "react"

import {
  CtaSection,
  type CtaVariant,
} from "@/components/arc/blocks/cta-section/cta-section"
import SegmentedControl from "@/components/arc/segmented-control/segmented-control"

export default function CtaSectionDemo() {
  const [variant, setVariant] = React.useState<CtaVariant>("centered")

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <SegmentedControl
        label="Call to action layout"
        options={[
          { value: "centered", label: "Centered" },
          { value: "split", label: "Split" },
          { value: "banner", label: "Banner" },
        ]}
        value={variant}
        onValueChange={(value) => setVariant(value as CtaVariant)}
      />
      <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
        <CtaSection
          key={variant}
          variant={variant}
          title="Bring your team together"
          description="Move projects and teammates into one workspace."
          primaryAction={{ label: "Start free trial", confirmedLabel: "Trial started" }}
        />
      </div>
    </div>
  )
}
