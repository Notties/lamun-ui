"use client"

import * as React from "react"

import { InViewTitle } from "@/components/arc/in-view-title/in-view-title"
import { Button } from "@/components/ui/button"

const variants = ["word", "line", "blur", "tracking", "wipe"] as const

export default function InViewTitleVariantsDemo() {
  const [variant, setVariant] = React.useState<(typeof variants)[number]>("word")
  const [run, setRun] = React.useState(0)

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <InViewTitle
        key={`${variant}-${run}`}
        as="h3"
        variant={variant}
        text="Made for busy teams"
      />
      <div className="flex flex-wrap justify-center gap-2">
        {variants.map((name) => (
          <Button
            key={name}
            size="sm"
            variant={name === variant ? "secondary" : "ghost"}
            className="capitalize"
            onClick={() => {
              setVariant(name)
              setRun((value) => value + 1)
            }}
          >
            {name}
          </Button>
        ))}
      </div>
    </div>
  )
}
