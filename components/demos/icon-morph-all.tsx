"use client"

import * as React from "react"

import { IconMorph } from "@/components/arc/icon-morph/icon-morph"
import { Button } from "@/components/ui/button"

const names = [
  "menu",
  "play",
  "plus",
  "copy",
  "theme",
  "chevron",
  "bell",
  "heart",
] as const

export default function IconMorphAllDemo() {
  const [on, setOn] = React.useState<string[]>([])

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {names.map((name) => (
        <Button
          key={name}
          variant="outline"
          size="icon"
          aria-label={name}
          aria-pressed={on.includes(name)}
          onClick={() =>
            setOn((all) =>
              all.includes(name) ? all.filter((entry) => entry !== name) : [...all, name]
            )
          }
        >
          <IconMorph name={name} state={on.includes(name)} size={18} />
        </Button>
      ))}
    </div>
  )
}
