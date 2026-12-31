import { describe, expect, test } from "bun:test"

import { BACK, createToastStore, MOST, type Clock } from "@/lib/toast-store"

/** A clock that only moves when it's told to. */
function still() {
  let now = 0
  let waiting: { at: number; call: () => void }[] = []
  const clock: Clock = {
    now: () => now,
    later(call, ms) {
      const one = { at: now + ms, call }
      waiting.push(one)
      return () => (waiting = waiting.filter((other) => other !== one))
    },
  }
  function pass(ms: number) {
    const end = now + ms
    for (;;) {
      const next = waiting.filter(({ at }) => at <= end).sort((a, b) => a.at - b.at)[0]
      if (!next) break
      waiting = waiting.filter((other) => other !== next)
      now = next.at
      next.call()
    }
    now = end
  }
  const store = createToastStore(clock)
  return { store, pass, titles: () => store.get().map(({ title }) => title) }
}

describe("toasts", () => {
  test("the newest is first, and each leaves by itself", () => {
    const { store, pass, titles } = still()
    store.show("success", "one")
    pass(1000)
    store.show("error", "two")
    expect(titles()).toEqual(["two", "one"])
    pass(4000)
    expect(titles()).toEqual(["two"])
    pass(4000)
    expect(titles()).toEqual([])
  })

  test("the same id changes it in place and starts its time again", () => {
    const { store, pass } = still()
    const id = store.show("loading", "Uploading")
    store.show("info", "later")
    pass(60_000)
    expect(store.get()).toHaveLength(1)
    store.show("success", "Uploaded", { id })
    expect(store.get().map(({ id, title, kind, version }) => ({ id, title, kind, version }))).toEqual([{ id, title: "Uploaded", kind: "success", version: 1 }])
    pass(4999)
    expect(store.get()).toHaveLength(1)
    pass(1)
    expect(store.get()).toHaveLength(0)
  })

  test("there are never more than a dozen, and the oldest go first", () => {
    const { store, titles } = still()
    const done: string[] = []
    store.undo("first", { onUndo: () => {}, onDone: () => done.push("first") })
    for (let count = 0; count < MOST; count += 1) store.show("info", `${count}`)
    expect(titles()).toHaveLength(MOST)
    expect(titles()).not.toContain("first")
    // What went that way can't be called back any more, so it's final.
    expect(done).toEqual(["first"])
  })

  test("a button closes it, unless it put something else in it", () => {
    const { store, titles } = still()
    const plain = store.show("info", "plain", { action: { label: "Open", onClick: () => {} } })
    store.act(plain)
    expect(titles()).toEqual([])
    const again = store.show("error", "failed", { action: { label: "Try again", onClick: () => store.show("loading", "Trying", { id: again }) } })
    store.act(again)
    expect(titles()).toEqual(["Trying"])
  })

  test("time stands still while it's held, and goes on where it was", () => {
    const { store, pass } = still()
    const id = store.show("info", "held")
    store.show("info", "elsewhere", { toasterId: "other" })
    pass(2000)
    store.hold("main", true)
    pass(60_000)
    expect(store.get().map(({ title }) => title)).toEqual(["held"])
    expect(store.left(id)).toEqual({ ms: 3000, runs: false })
    store.hold("main", false)
    pass(2999)
    expect(store.get()).toHaveLength(1)
    pass(1)
    expect(store.get()).toHaveLength(0)
  })

  test("one that comes while it's held waits too", () => {
    const { store, pass } = still()
    store.hold("main", true)
    store.show("info", "new")
    pass(60_000)
    expect(store.get()).toHaveLength(1)
    store.hold("main", false)
    pass(5000)
    expect(store.get()).toHaveLength(0)
  })
})

describe("one that can be undone", () => {
  function start(options: { onDone?: () => void } = {}) {
    const { store, pass } = still()
    const heard: string[] = []
    const id = store.undo("Deleted", { undone: "It's back", onUndo: () => heard.push("undo"), onDone: () => heard.push("done"), ...options })
    return { store, pass, heard, id }
  }

  test("is final once, when its 6 seconds are over", () => {
    const { store, pass, heard, id } = start()
    expect(store.left(id).ms).toBe(6000)
    pass(5999)
    expect(heard).toEqual([])
    pass(1)
    expect(heard).toEqual(["done"])
    store.dismiss(id)
    store.act(id)
    pass(60_000)
    expect(heard).toEqual(["done"])
  })

  test("undone, it says so and leaves, and is never final", () => {
    const { store, pass, heard, id } = start()
    pass(3000)
    store.act(id)
    store.act(id)
    expect(heard).toEqual(["undo"])
    expect(store.get()[0]).toMatchObject({ id, title: "It's back", kind: "success", undo: { over: true } })
    pass(BACK)
    expect(store.get()).toEqual([])
    expect(heard).toEqual(["undo"])
  })

  test("closed early it's final too", () => {
    const { store, heard, id } = start()
    store.dismiss(id)
    expect(heard).toEqual(["done"])
  })

  test("what it says after leaves even with the pointer still on it", () => {
    const { store, pass, id } = start()
    store.hold("main", true)
    store.act(id)
    pass(BACK)
    expect(store.get()).toEqual([])
  })

  test("what's called when it's final can show another one", () => {
    const { store, pass } = still()
    store.undo("Deleted", { onUndo: () => {}, onDone: () => store.show("success", "Gone for good") })
    pass(6000)
    expect(store.get().map(({ title }) => title)).toEqual(["Gone for good"])
  })
})
