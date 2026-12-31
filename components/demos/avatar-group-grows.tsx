"use client"

import * as React from "react"

import { AvatarGroup } from "@/components/arc/avatar-group/avatar-group"
import { Button } from "@/components/ui/button"

const names = ["Maya Chen", "Leo Park", "Sara Ruiz", "Tom Hale", "Ines Ma", "สมชาย ใจดี"]

export default function AvatarGroupGrowsDemo() {
  const [count, setCount] = React.useState(2)

  return (
    <div className="flex flex-col items-center gap-5">
      <AvatarGroup
        size="lg"
        max={6}
        label="In this call"
        members={names
          .slice(0, count)
          .map((name) => ({ name, status: "online" as const }))}
      />
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          disabled={count === 1}
          onClick={() => setCount(count - 1)}
        >
          One leaves
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={count === names.length}
          onClick={() => setCount(count + 1)}
        >
          One joins
        </Button>
      </div>
    </div>
  )
}
