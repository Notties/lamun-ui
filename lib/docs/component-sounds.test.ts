import { describe, expect, test } from "bun:test"

import * as kit from "@/components/beui/sounds"
import { arcBlocks, arcComponents } from "@/lib/docs/arc-registry"
import { beuiComponents } from "@/lib/docs/beui-registry"
import { componentSounds, quietComponents } from "@/lib/docs/component-sounds"
import { components } from "@/lib/docs/registry"
import messages from "@/messages/en.json"

const pages = [...new Set([...components, ...arcComponents, ...arcBlocks, ...beuiComponents].map(({ slug }) => slug))]
const matched = Object.keys(componentSounds)
const quiet = Object.values(quietComponents).flat()

describe("the sounds of the components", () => {
  // A new component either plays something or is quiet for a reason.
  test("are decided for every component, once", () => {
    expect([...matched, ...quiet].toSorted()).toEqual(pages.toSorted())
  })

  test("exist", () => {
    const named = Object.values(componentSounds).flatMap((matches) => matches.map(([, sound]) => sound))
    expect(named.filter((name) => !(`${name}Sound` in kit))).toEqual([])
  })

  test("use every moment there is a word for", () => {
    const used = new Set(Object.values(componentSounds).flatMap((matches) => matches.map(([moment]) => moment as string)))
    expect(Object.keys(messages.sound.moments).filter((moment) => !used.has(moment))).toEqual([])
  })
})
