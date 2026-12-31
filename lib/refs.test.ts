import { describe, expect, test } from "bun:test"
import * as React from "react"

import { setRefs } from "@/lib/refs"

describe("setRefs", () => {
  // A component that needs its own ref still honors the one it was given.
  test("sets object and callback refs, and skips missing ones", () => {
    const own = React.createRef<string>()
    const given = React.createRef<string>()
    const called: (string | null)[] = []
    const set = setRefs<string>(own, given, (value) => {
      called.push(value)
    }, undefined)

    set("node")
    expect([own.current, given.current, called]).toEqual(["node", "node", ["node"]])
    set(null)
    expect([own.current, given.current, called]).toEqual([null, null, ["node", null]])
  })
})
