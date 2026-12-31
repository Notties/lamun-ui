import { describe, expect, test } from "bun:test"
import { readFileSync } from "node:fs"

import { motionRecipes, motionTokens } from "@/lib/docs/motion"

const css = readFileSync(new URL("../../app/globals.css", import.meta.url), "utf8")

/** The value a custom property is declared with in globals.css. */
function declared(name: string) {
  return css.match(new RegExp(`\\s${name}:\\s*([^;]+);`))?.[1].trim()
}

const token = (name: string) =>
  motionTokens.flatMap((group) => group.tokens).find((entry) => entry.name === name)?.value

describe("motion tokens", () => {
  // The shared scale is transitions.dev's; a value here only changes with it.
  test("match the transitions.dev scale", () => {
    expect(
      Object.fromEntries(
        [
          "--duration-stagger",
          "--duration-micro",
          "--duration-quick",
          "--duration-fast",
          "--duration-medium",
          "--duration-slow",
          "--duration-very-slow",
          "--ease-smooth-out",
          "--ease-in-out",
          "--ease-out",
          "--ease-linear",
          "--ease-bounce",
          "--ease-bounce-strong",
          "--distance-micro",
          "--distance-small",
          "--distance-base",
          "--distance-medium",
          "--distance-large",
          "--scale-large",
          "--scale-medium",
          "--scale-small",
          "--scale-tiny",
          "--blur-small",
          "--blur-medium",
          "--blur-large",
        ].map((name) => [name, token(name)])
      )
    ).toEqual({
      "--duration-stagger": "40ms",
      "--duration-micro": "80ms",
      "--duration-quick": "150ms",
      "--duration-fast": "250ms",
      "--duration-medium": "350ms",
      "--duration-slow": "400ms",
      "--duration-very-slow": "500ms",
      "--ease-smooth-out": "cubic-bezier(0.22, 1, 0.36, 1)",
      "--ease-in-out": "ease-in-out",
      "--ease-out": "ease-out",
      "--ease-linear": "linear",
      "--ease-bounce": "cubic-bezier(0.34, 1.36, 0.64, 1)",
      "--ease-bounce-strong": "cubic-bezier(0.34, 3.85, 0.64, 1)",
      "--distance-micro": "4px",
      "--distance-small": "6px",
      "--distance-base": "8px",
      "--distance-medium": "12px",
      "--distance-large": "30px",
      "--scale-large": "0.96",
      "--scale-medium": "0.97",
      "--scale-small": "0.98",
      "--scale-tiny": "0.99",
      "--blur-small": "2px",
      "--blur-medium": "3px",
      "--blur-large": "8px",
    })
  })

  test("are declared in globals.css with the documented values", () => {
    const tokens = motionTokens.flatMap((group) => group.tokens)
    expect(tokens.length).toBeGreaterThan(0)
    for (const entry of tokens) {
      expect([entry.name, declared(entry.name)]).toEqual([entry.name, entry.value])
    }
  })
})

describe("motion recipes", () => {
  test("declare every variable they document in globals.css", () => {
    expect(motionRecipes.length).toBeGreaterThan(0)
    for (const recipe of motionRecipes) {
      for (const [name, value] of recipe.variables) {
        expect([recipe.name, name, declared(name)]).toEqual([recipe.name, name, value])
      }
    }
  })

  test("name the components that use them", () => {
    for (const recipe of motionRecipes) {
      expect([recipe.name, recipe.usedBy.length > 0]).toEqual([recipe.name, true])
    }
  })
})
