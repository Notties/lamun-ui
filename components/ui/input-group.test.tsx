import { describe, expect, test } from "bun:test"
import { renderToStaticMarkup } from "react-dom/server"

import { InputGroupButton } from "@/components/ui/input-group"

const classes = (html: string) => html.match(/class="([^"]*)"/)?.[1].split(" ") ?? []

describe("InputGroupButton", () => {
  // The group is 40px on touch screens; its buttons stay their own size
  // inside it instead of taking the Button's touch height.
  test("keeps its size on touch screens", () => {
    for (const size of ["xs", "sm", "icon-xs", "icon-sm"] as const) {
      const grow = classes(renderToStaticMarkup(<InputGroupButton size={size}>Go</InputGroupButton>)).filter(
        (name) => name.startsWith("pointer-coarse:h-") || name.startsWith("pointer-coarse:size-")
      )
      expect([size, grow.filter((name) => !/:(h|size)-(5|6|7)$/.test(name))]).toEqual([size, []])
    }
  })
})
