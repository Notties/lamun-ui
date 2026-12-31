"use client"

import * as React from "react"

import { CtaSection } from "@/components/arc/blocks/cta-section/cta-section"
import { Button } from "@/components/ui/button"

export default function CtaSectionClosesDemo() {
  const [closed, setClosed] = React.useState(false)

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
        <CtaSection
          key={String(closed)}
          variant="banner"
          title="Year-end stock count"
          description="Get ready with a free checklist."
          primaryAction={{ label: "Get the checklist" }}
          secondaryAction={null}
          note=""
          onDismiss={() => setClosed(true)}
        />
      </div>
      {closed && (
        <Button size="sm" variant="outline" onClick={() => setClosed(false)}>
          Show it again
        </Button>
      )}
    </div>
  )
}
