import { describe, expect, test } from "bun:test"

import { docLinks } from "@/lib/docs/registry"
import { matches, pageFilter, pageScore } from "@/lib/docs/search"
import { searchWords } from "@/lib/docs/search-words"
import en from "@/messages/en.json"
import th from "@/messages/th.json"

/** The pages a search finds in a language, best first. */
function find(query: string, pages: Record<string, { title: string }>) {
  return docLinks
    .map((link) => {
      const name = link.title ?? pages[link.href].title
      return { name, score: pageScore(name, query, searchWords[link.href]) }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ name }) => name)
}

describe("pageScore", () => {
  test("ranks the name over other words, and its start over its middle", () => {
    const scores = [
      pageScore("Button", "button"),
      pageScore("Button Group", "button"),
      pageScore("Split Button", "button"),
      pageScore("Input", "put"),
      pageScore("Copy Button", "ปุ่ม", "ปุ่มคัดลอก คัดลอก"),
      pageScore("Expanding Search", "ค้นหา", "ช่องค้นหาแบบขยาย"),
      pageScore("Date Range Picker", "picker date"),
      pageScore("Date Picker", "dtpckr"),
      pageScore("Badge", "ปุ่ม", "ป้าย"),
    ]
    expect(scores).toEqual(scores.toSorted((a, b) => b - a))
    expect(new Set(scores).size).toBe(scores.length)
    expect(scores.at(-2)).toBeGreaterThan(0)
    expect(scores.at(-1)).toBe(0)
  })

  test("shows everything until something is typed", () => {
    expect(pageScore("Badge", "  ")).toBe(1)
  })
})

describe("pageFilter", () => {
  test("scores an item by its name and words, not by its address", () => {
    expect(pageFilter("/components/badge", "ป้าย", ["Badge", "ป้ายสถานะ"])).toBeGreaterThan(0)
    expect(pageFilter("/components/badge", "components", ["Badge", "ป้ายสถานะ"])).toBe(0)
  })

  test("scores the heading of a group, which has no name or words", () => {
    expect(pageFilter("Foundations", "")).toBe(1)
    expect(pageFilter("Foundations", "button", [])).toBeLessThan(1)
  })
})

describe("matches", () => {
  test("ignores case and the spaces around what was typed", () => {
    expect(matches("Dropdown Menu", "  MENU ")).toBe(true)
    expect(matches("Badge", "button")).toBe(false)
  })

  test("looks in the other words too, and matches everything until something is typed", () => {
    expect(matches("Badge", "ป้าย", "ป้ายสถานะ แท็ก")).toBe(true)
    expect(matches("Badge", "")).toBe(true)
  })
})

describe("search", () => {
  test("knows Thai words for every page", () => {
    expect(Object.keys(searchWords).toSorted()).toEqual(
      docLinks.map((link) => link.href).toSorted()
    )
    for (const [href, words] of Object.entries(searchWords)) {
      expect(words, href).toMatch(/[\u0E00-\u0E7F]/)
    }
  })

  test("finds a page by its name in either language", () => {
    for (const [href, { title }] of [...Object.entries(en.pages), ...Object.entries(th.pages)]) {
      expect(pageScore("", title, searchWords[href]), `${href} ${title}`).toBeGreaterThan(0)
    }
  })

  test("puts the page people mean first", () => {
    expect(find("ปุ่ม", th.pages)[0]).toBe("Button")
    expect(find("ตาราง", th.pages)[0]).toBe("Table")
    expect(find("สี", th.pages)[0]).toBe("สี")
    expect(find("colors", th.pages)[0]).toBe("สี")
    expect(find("สี", en.pages)[0]).toBe("Colors")
    expect(find("modal", en.pages)[0]).toBe("Dialog")
    expect(find("date", en.pages).slice(0, 2)).toEqual(["Date Picker", "Date Range Picker"])
  })
})
