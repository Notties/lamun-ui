"use client"

import * as React from "react"

import { TextMorph } from "@/components/arc/text-morph/text-morph"
import { Button } from "@/components/ui/button"

export default function TextMorphNumberDemo() {
  const [plan, setPlan] = React.useState("Team plan")

  return (
    <div className="flex flex-col items-center gap-5">
      <TextMorph as="h3" className="text-2xl font-medium">
        {plan}
      </TextMorph>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          setPlan((value) => (value === "Team plan" ? "Business plan" : "Team plan"))
        }
      >
        Switch plan
      </Button>
    </div>
  )
}
