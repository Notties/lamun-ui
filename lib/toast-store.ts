// What toasts there are and how long each has left. It knows nothing about how
// they look: components/ui/toast.tsx shows them, and `toast()` there is how
// they're made.

export type ToastKind = "plain" | "success" | "info" | "warning" | "error" | "loading"

export type ToastAction = {
  label: string
  /** The toast closes after it, unless this puts something else in it. */
  onClick: () => void
}

export type ToastOptions = {
  /** The same id again changes that toast in place instead of adding one. */
  id?: string
  description?: string
  action?: ToastAction
  /** How long it stays, in ms. Infinity keeps it until somebody closes it. */
  duration?: number
  /** Which `<Toaster id>` shows it, on a page with more than one. */
  toasterId?: string
  /** After it's gone, whether its time ran out or somebody closed it. */
  onClose?: () => void
}

export type UndoOptions = Omit<ToastOptions, "action" | "duration" | "onClose"> & {
  /** How long there is to change your mind. */
  seconds?: number
  /** What the button says. */
  label?: string
  /** Puts everything back. */
  onUndo: () => void
  /** What the toast says once it's back. */
  undone?: string
  /** It's final now: the time ran out, or the toast was closed. It never comes after `onUndo`. */
  onDone?: () => void
  /** Ctrl+Z, or ⌘Z on a Mac, does it too, except while typing. */
  shortcut?: boolean
}

export type Undo = Required<Pick<UndoOptions, "seconds" | "label" | "onUndo" | "undone" | "shortcut">> &
  Pick<UndoOptions, "onDone"> & {
    /** It was called back: the toast only says so now, and leaves. */
    over: boolean
  }

export type ToastEntry = {
  id: string
  toaster: string
  kind: ToastKind
  title: string
  description?: string
  action?: ToastAction
  duration: number
  undo?: Undo
  onClose?: () => void
  /** Goes up with every toast, so the newest is on top. */
  order: number
  /** Goes up every time it changes. */
  version: number
}

/** The `<Toaster>` that has no id. */
export const MAIN = "main"

const STAY = 5000
/** Trouble takes longer to read. */
const LONGER = 1.6
/** How long it says that something is back. */
export const BACK = 1500
/** The oldest go when there are more than this. */
export const MOST = 12

const stayOf = (kind: ToastKind) => (kind === "loading" ? Infinity : kind === "warning" || kind === "error" ? STAY * LONGER : STAY)

/** The clock it goes by, so a test can move the time itself. */
export type Clock = { now: () => number; later: (call: () => void, ms: number) => () => void }

const realClock: Clock = {
  now: () => performance.now(),
  later: (call, ms) => {
    const timer = setTimeout(call, ms)
    return () => clearTimeout(timer)
  },
}

type Timer = {
  /** How much was left when it last started, or stopped. */
  left: number
  /** When it started, while it runs. */
  since?: number
  stop?: () => void
}

export function createToastStore(clock: Clock = realClock) {
  let list: ToastEntry[] = []
  let made = 0
  const timers = new Map<string, Timer>()
  const held = new Set<string>()
  const listeners = new Set<() => void>()

  const find = (id: string) => list.find((entry) => entry.id === id)

  function commit(next: ToastEntry[]) {
    list = next
    for (const listener of listeners) listener()
  }

  function pause(id: string) {
    const timer = timers.get(id)
    if (!timer || timer.since === undefined) return
    timer.stop?.()
    timers.set(id, { left: Math.max(timer.left - (clock.now() - timer.since), 0) })
  }

  function go(entry: ToastEntry) {
    const timer = timers.get(entry.id)
    // What says that it's back leaves by itself, wherever the pointer is: it's still on the button that was pressed.
    if (!timer || timer.since !== undefined || !Number.isFinite(timer.left) || (held.has(entry.toaster) && !entry.undo?.over)) return
    timers.set(entry.id, { left: timer.left, since: clock.now(), stop: clock.later(() => close([entry.id]), timer.left) })
  }

  function restart(entry: ToastEntry) {
    timers.get(entry.id)?.stop?.()
    timers.set(entry.id, { left: entry.duration })
    go(entry)
  }

  function forget(gone: ToastEntry[]) {
    for (const { id } of gone) {
      timers.get(id)?.stop?.()
      timers.delete(id)
    }
  }

  /** Whoever was waiting to know hears it after the toast is gone, so they can show another one. */
  function told(gone: ToastEntry[]) {
    for (const { undo, onClose } of gone) {
      if (undo && !undo.over) undo.onDone?.()
      onClose?.()
    }
  }

  function close(ids: string[]) {
    const gone = list.filter(({ id }) => ids.includes(id))
    if (gone.length === 0) return
    forget(gone)
    commit(list.filter((entry) => !gone.includes(entry)))
    told(gone)
  }

  function put(kind: ToastKind, title: string, { id, toasterId, duration, ...options }: ToastOptions, undo?: Undo) {
    const before = id === undefined ? undefined : find(id)
    const entry: ToastEntry = {
      ...options,
      id: id ?? `toast-${made + 1}`,
      toaster: toasterId ?? before?.toaster ?? MAIN,
      kind,
      title,
      duration: duration ?? stayOf(kind),
      undo,
      order: before?.order ?? made + 1,
      version: before ? before.version + 1 : 0,
    }
    if (before) commit(list.map((other) => (other === before ? entry : other)))
    else {
      made += 1
      const all = [entry, ...list]
      const gone = all.slice(MOST)
      forget(gone)
      commit(all.slice(0, MOST))
      told(gone)
    }
    restart(entry)
    return entry.id
  }

  return {
    show: (kind: ToastKind, title: string, options: ToastOptions = {}) => put(kind, title, options),

    undo(title: string, { seconds = 6, label = "Undo", undone = "Undone", onUndo, onDone, shortcut = false, ...options }: UndoOptions) {
      return put("plain", title, { ...options, duration: seconds * 1000 }, { seconds, label, undone, onUndo, onDone, shortcut, over: false })
    },

    /** Closes one, or all of them. */
    dismiss: (id?: string) => close(id === undefined ? list.map((entry) => entry.id) : [id]),

    /** Its button was pressed. */
    act(id: string) {
      const entry = find(id)
      if (!entry) return
      if (entry.undo) {
        if (entry.undo.over) return
        // It's over before anybody hears of it, so nothing that follows counts as the time running out.
        const over: ToastEntry = {
          ...entry,
          kind: "success",
          title: entry.undo.undone,
          description: undefined,
          duration: BACK,
          undo: { ...entry.undo, over: true },
          version: entry.version + 1,
        }
        commit(list.map((other) => (other === entry ? over : other)))
        restart(over)
        entry.undo.onUndo()
        return
      }
      entry.action?.onClick()
      if (find(id)?.version === entry.version) close([id])
    },

    /** Time stands still in a toaster, or goes on. */
    hold(toaster: string, on: boolean) {
      if (on) held.add(toaster)
      else held.delete(toaster)
      for (const entry of list) {
        if (entry.toaster !== toaster) continue
        if (on && !entry.undo?.over) pause(entry.id)
        else go(entry)
      }
    },

    /** How many ms it has left, and whether they're running. */
    left(id: string) {
      const timer = timers.get(id)
      if (!timer) return { ms: 0, runs: false }
      if (timer.since === undefined) return { ms: timer.left, runs: false }
      return { ms: Math.max(timer.left - (clock.now() - timer.since), 0), runs: true }
    },

    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },

    get: () => list,
  }
}

export type ToastStore = ReturnType<typeof createToastStore>
