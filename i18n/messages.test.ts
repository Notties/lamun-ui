import { describe, expect, test } from "bun:test"

import { accents, fonts, neutrals, radii, spacings, themeTemplates } from "@/lib/themes"
import en from "@/messages/en.json"
import th from "@/messages/th.json"

type Group = { [key: string]: string | Group }

/** Every message by its full key: { nav: { menu: "Menu" } } → { "nav.menu": "Menu" }. */
function flatten(group: Group, prefix = ""): Record<string, string> {
  return Object.assign(
    {},
    ...Object.entries(group).map(([key, value]) =>
      typeof value === "string"
        ? { [prefix + key]: value }
        : flatten(value, `${prefix}${key}.`)
    )
  )
}

/** What the page fills in: the {arguments} and <tags> of a message, once each. */
function slots(message: string) {
  return [...new Set(message.match(/\{\w+(?=[,}])|<\w+>/g))].toSorted()
}

describe("messages", () => {
  const english = flatten(en)
  const thai = flatten(th)

  test("have the same keys in both languages", () => {
    expect(Object.keys(thai).toSorted()).toEqual(Object.keys(english).toSorted())
  })

  test("fill in the same things in both languages", () => {
    for (const [key, message] of Object.entries(english)) {
      expect(slots(thai[key]), key).toEqual(slots(message))
    }
  })

  // lib/themes.ts keeps the English names for DESIGN.md.
  test("name the parts of a theme as lib/themes.ts does", () => {
    const names = (options: Record<string, { name: string }>) =>
      Object.fromEntries(Object.entries(options).map(([id, { name }]) => [id, name]))

    expect<Group>(en.theme.accent.names).toEqual(names(accents))
    expect<Group>(en.theme.neutral.names).toEqual(names(neutrals))
    expect<Group>(en.theme.radius.names).toEqual(names(radii))
    expect<Group>(en.theme.spacing.names).toEqual(names(spacings))
    expect<Group>(en.theme.font.names).toEqual(names(fonts))
    expect<Group>(en.themes.templates).toEqual(
      Object.fromEntries(themeTemplates.map(({ id, name }) => [id, name]))
    )
  })
})
