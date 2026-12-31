import { describe, expect, test } from "bun:test"

import { joinIds } from "@/lib/aria"

describe("joinIds", () => {
  test("joins id lists in order, dropping blanks and repeats", () => {
    expect(joinIds("hint", "f1-description f1-error")).toBe("hint f1-description f1-error")
    expect(joinIds(undefined, "f1-description", "f1-description")).toBe("f1-description")
  })

  test("is undefined when there's nothing to point at", () => {
    expect(joinIds(undefined, "", "  ")).toBeUndefined()
  })
})
