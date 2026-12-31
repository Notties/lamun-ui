import { describe, expect, test } from "bun:test"
import { renderToStaticMarkup } from "react-dom/server"

import { DataTable, groupRows, nestRows, sortRows, type DataTableColumn } from "@/components/ui/data-table"

type Part = { id: string; parent?: string; size: number }

const parts: Part[] = [
  { id: "b", size: 1 },
  { id: "a", size: 2 },
  { id: "a2", parent: "a", size: 5 },
  { id: "a1", parent: "a", size: 9 },
  { id: "a1x", parent: "a1", size: 3 },
]
const columns: DataTableColumn<Part>[] = [
  { id: "id", header: "Id", cell: ({ id }) => id, sort: ({ id }) => id },
  { id: "size", header: "Size", cell: ({ size }) => size, sort: ({ size }) => size },
]
const nest = (rows: Part[], options?: { column?: string; descending?: boolean; shut?: string[] }) =>
  nestRows(rows, {
    rowKey: ({ id }) => id,
    parentKey: ({ parent }) => parent,
    order: (level) => sortRows(level, columns, { column: options?.column ?? "id", descending: options?.descending ?? false }),
    shut: options?.shut,
  })
const ids = (rows: ReturnType<typeof nest>) => rows.map(({ row }) => row.id).join(" ")

describe("groupRows", () => {
  const by = (row: Part) => (row.size % 2 ? "odd" : "even")
  test("puts the rows in parts, in the order both come in", () => {
    expect(groupRows(parts, by).map(({ key, rows }) => [key, rows.map(({ id }) => id).join(" ")])).toEqual([
      ["odd", "b a2 a1 a1x"],
      ["even", "a"],
    ])
  })

  test("has no part without rows", () => {
    expect(groupRows([], by)).toEqual([])
  })
})

describe("nestRows", () => {
  test("puts each row right after what it's part of", () => {
    expect(ids(nest(parts))).toBe("a a1 a1x a2 b")
    expect(nest(parts).map(({ nest }) => nest.depth)).toEqual([0, 1, 2, 1, 0])
  })

  test("sorts the rows of a level, and keeps them under it", () => {
    expect(ids(nest(parts, { column: "size", descending: true }))).toBe("a a1 a1x a2 b")
    expect(ids(nest(parts, { column: "size" }))).toBe("b a a2 a1 a1x")
  })

  test("leaves out what's under a shut row, and still counts it", () => {
    const [first, second] = nest(parts, { shut: ["a"] })
    expect(ids(nest(parts, { shut: ["a"] }))).toBe("a b")
    expect(first.nest).toMatchObject({ under: 2, open: false })
    expect(second.nest).toMatchObject({ under: 0, open: false })
  })

  // The lines go on past a row only when another one of its level comes after it.
  test("says which levels go on", () => {
    expect(nest(parts).map(({ nest }) => nest.more)).toEqual([[true], [true, true], [true, true, false], [true, false], [false]])
  })

  test("a row whose parent isn't there stands at the top", () => {
    expect(ids(nest(parts.filter(({ id }) => id !== "a")))).toBe("a1 a1x a2 b")
  })
})

describe("DataTable", () => {
  // The heading of a group sticks right under it, so a taller one would cover it.
  test("a column's tall cells don't make its heading taller", () => {
    const tall = columns.map((column) => ({ ...column, className: "w-1/2 align-top py-2.5 whitespace-normal" }))
    const html = renderToStaticMarkup(<DataTable sticky label="Parts" columns={tall} rows={parts} rowKey={({ id }) => id} />)
    const [heading] = html.match(/<th [^>]*>/)!
    const [cell] = html.match(/<td [^>]*>/)!
    expect(cell).toContain("py-2.5")
    expect(cell).toContain("align-top")
    expect(heading).toContain("w-1/2")
    expect(heading).toContain("h-9")
    for (const taller of ["py-2.5", "align-top", "whitespace-normal"]) expect(heading).not.toContain(taller)
  })
})
