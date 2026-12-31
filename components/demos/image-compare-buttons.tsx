"use client"

import * as React from "react"

import { ImageCompare } from "@/components/arc/image-compare/image-compare"
import { Button } from "@/components/ui/button"

export default function ImageCompareButtonsDemo() {
  const [position, setPosition] = React.useState(50)

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <div className="w-full">
        <ImageCompare
          label="Old and new logo"
          labels={["Old", "New"]}
          position={position}
          onPositionChange={setPosition}
          aspectRatio="16 / 9"
          before={
            <div className="flex size-full items-center justify-center bg-tag-gray text-4xl font-light tracking-widest text-muted-foreground">
              harbour
            </div>
          }
          after={
            <div className="flex size-full items-center justify-center bg-primary text-4xl font-semibold text-primary-foreground">
              harbour
            </div>
          }
        />
      </div>
      <div className="flex gap-2">
        {[
          ["Old", 100],
          ["Half", 50],
          ["New", 0],
        ].map(([name, value]) => (
          <Button
            key={name}
            size="sm"
            variant={Math.round(position) === value ? "secondary" : "ghost"}
            onClick={() => setPosition(Number(value))}
          >
            {name}
          </Button>
        ))}
      </div>
    </div>
  )
}
