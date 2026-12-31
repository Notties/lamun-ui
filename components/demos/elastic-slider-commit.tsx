"use client"

import * as React from "react"

import { ElasticSlider } from "@/components/arc/elastic-slider/elastic-slider"

export default function ElasticSliderCommitDemo() {
  const [saved, setSaved] = React.useState(70)

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <ElasticSlider
        label="Receipt darkness"
        defaultValue={saved}
        step={5}
        largeStep={25}
        format={(value) => `${value}%`}
        onValueCommit={setSaved}
      />
      <p className="text-xs text-muted-foreground" aria-live="polite">
        Saved at {saved}%. Page Up and Page Down move by 25.
      </p>
    </div>
  )
}
