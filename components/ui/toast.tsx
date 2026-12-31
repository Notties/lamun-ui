"use client"

import * as React from "react"
import { cn } from "cn"
import {
  AnimatePresence,
  animate,
  motion,
  useIsPresent,
  useMotionValue,
  useMotionValueEvent,
  usePresence,
  useTransform,
  type HTMLMotionProps,
  type Transition,
} from "motion/react"
import {
  CheckCircleIcon,
  CheckIcon,
  CloseIcon,
  DangerTriangleIcon,
  InfoCircleIcon,
  LoaderIcon,
} from "@solar-icons/react/linear"

import { motionTokensV2 as tokens } from "@/components/arc/motion-tokens"
import { Button } from "@/components/ui/button"
import { KbdGroup } from "@/components/ui/kbd"
import { useToastSounds } from "@/components/ui/sound"
import {
  createToastStore,
  MAIN,
  type ToastEntry,
  type ToastKind,
  type ToastOptions,
  type UndoOptions,
} from "@/lib/toast-store"
import { useLessMotion } from "@/lib/less-motion"

// Adapted from Arc's free Toast stack (MIT, uiarc.dev): how the stack tucks,
// fans out and is thrown away is theirs. The one that can be undone is drawn
// here, from what their public page says about it.

const store = createToastStore()

/** What the toast says at each point of something that takes a while. */
type PromiseWords<T> = {
  loading: string
  success: string | ((value: T) => string)
  error: string | ((error: unknown) => string)
}

function toast(title: string, options?: ToastOptions) {
  return store.show("plain", title, options)
}

toast.success = (title: string, options?: ToastOptions) => store.show("success", title, options)
toast.info = (title: string, options?: ToastOptions) => store.show("info", title, options)
toast.warning = (title: string, options?: ToastOptions) => store.show("warning", title, options)
toast.error = (title: string, options?: ToastOptions) => store.show("error", title, options)
/** Stays until it's changed by its id, or dismissed. */
toast.loading = (title: string, options?: ToastOptions) => store.show("loading", title, options)
/** What was just done, with a few seconds to call it back. */
toast.undo = (title: string, options: UndoOptions) => store.undo(title, options)
/** Closes the one with this id, or all of them. */
toast.dismiss = (id?: string) => store.dismiss(id)
toast.promise = <T,>(work: Promise<T> | (() => Promise<T>), { loading, success, error }: PromiseWords<T>, options?: ToastOptions) => {
  const id = store.show("loading", loading, options)
  const settled = typeof work === "function" ? work() : work
  settled.then(
    (value) => store.show("success", typeof success === "function" ? success(value) : success, { ...options, id }),
    (reason) => store.show("error", typeof error === "function" ? error(reason) : error, { ...options, id })
  )
  return id
}

/** What a tucked toast shows above the one in front of it, in px. */
const PEEK = 14
const GAP = 12
/** How much smaller each one further back is. */
const STEP = 0.05
/** How many there are to see. The others wait behind. */
const SEEN = 3
/** A swipe this far has faded most of the way out. */
const FADED = 280

const { duration, ease, spring, blur } = tokens
const none: Transition = { duration: 0 }
const fade: Transition = { duration: duration.fast, ease: ease.standard }
const enter: Transition = { duration: duration.standard, ease: ease.enter }

const looks: Record<Exclude<ToastKind, "plain">, { icon: typeof CheckIcon; tone: string }> = {
  success: { icon: CheckIcon, tone: "text-success-foreground" },
  info: { icon: InfoCircleIcon, tone: "text-info-foreground" },
  warning: { icon: DangerTriangleIcon, tone: "text-warning-foreground" },
  error: { icon: CloseIcon, tone: "text-destructive" },
  loading: { icon: LoaderIcon, tone: "text-icon" },
}

/** What only a screen reader says, and the close button. */
type ToastLabels = {
  close: string
  /** `{seconds}` is how long there is. */
  undoWithin: string
} & Record<Exclude<ToastKind, "plain">, string>

const english: ToastLabels = {
  close: "Close",
  undoWithin: "Undo within {seconds} seconds",
  success: "Success",
  info: "Info",
  warning: "Warning",
  error: "Error",
  loading: "In progress",
}

const noToasts: ToastEntry[] = []
const noneYet = () => noToasts

function onVisibility(listener: () => void) {
  document.addEventListener("visibilitychange", listener)
  return () => document.removeEventListener("visibilitychange", listener)
}

/** Where something let go of at this speed would come to rest. */
const project = (speed: number) => ((speed / 1000) * 0.99) / (1 - 0.99)

/** Pulled the wrong way it follows less and less, like a page past its end. */
const resist = (distance: number, width: number) => (1 - 1 / ((distance * 0.55) / width + 1)) * width

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))

type Size = { width: number; height: number }
type Spot = Size & { y: number; scale: number; opacity: number; content: number }

const unknown: Size = { width: 0, height: 0 }

/**
 * Closed, the ones behind take the size of the one in front, so their edges
 * line up. Open, each has its own, with a gap between. The list covers the
 * gaps too, so moving from one to another never closes it.
 */
function placed(toasts: ToastEntry[], sizes: Record<string, Size>, open: boolean) {
  const own = toasts.map(({ id }) => sizes[id] ?? unknown)
  const front = own[0] ?? unknown
  const tops = own.map((_, index) => own.slice(0, Math.min(index, SEEN)).reduce((sum, { height }) => sum + height + GAP, 0))
  const spots = toasts.map((_, index): Spot => {
    const opacity = index < SEEN ? 1 : 0
    if (open) return { ...own[index], y: -tops[index], scale: 1, opacity, content: 1 }
    const depth = Math.min(index, SEEN)
    return { ...front, y: -PEEK * depth, scale: 1 - STEP * depth, opacity, content: index === 0 ? 1 : 0 }
  })
  const last = Math.min(toasts.length, SEEN) - 1
  const height = last < 0 ? 0 : open ? tops[last] + own[last].height : front.height + PEEK * last
  return { spots, height }
}

/** What leaves is only there for the eye while it fades. */
function Swap(props: HTMLMotionProps<"span">) {
  return <motion.span {...props} aria-hidden={!useIsPresent() || undefined} />
}

const textSwap = (still: boolean) =>
  ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0, transition: fade },
    transition: still ? fade : enter,
  }) satisfies HTMLMotionProps<"span">

const hiddenIcon = { opacity: 0, scale: 0.85, filter: `blur(${blur.subtle}px)` }

/** The scale is on a spring; the blur isn't, so it never goes below nothing. */
const iconSwap = (still: boolean) =>
  still
    ? textSwap(true)
    : ({
        initial: hiddenIcon,
        animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
        exit: { ...hiddenIcon, transition: fade },
        transition: { ...spring.snappy, opacity: fade, filter: fade },
      } satisfies HTMLMotionProps<"span">)

function Icon({ kind, still }: { kind: ToastKind; still: boolean }) {
  if (kind === "plain") return null
  const { icon: Glyph, tone } = looks[kind]
  return (
    <span aria-hidden className={cn("grid h-5 w-4.5 shrink-0 place-items-center transition-colors duration-(--press-dur)", tone)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <Swap key={kind} className="col-start-1 row-start-1" {...iconSwap(still)}>
          <Glyph className={cn("size-4.5", kind === "loading" && "animate-spin motion-reduce:animate-none")} />
        </Swap>
      </AnimatePresence>
    </span>
  )
}

function Words({ id, title, description, still }: { id: string; title: string; description?: string; still: boolean }) {
  return (
    <div className="relative min-w-0 flex-1 text-sm leading-5 wrap-anywhere">
      <span id={id} className="relative block font-medium text-popover-foreground">
        <AnimatePresence mode="popLayout" initial={false}>
          <Swap key={title} className="block" {...textSwap(still)}>
            {title}
          </Swap>
        </AnimatePresence>
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        {description && (
          <Swap key={description} className="mt-0.5 block text-muted-foreground" {...textSwap(still)}>
            {description}
          </Swap>
        )}
      </AnimatePresence>
    </div>
  )
}

/** The button folds its width away when it's no longer there, so the words get the room. */
function ActionSlot({ still, className, children }: { still: boolean; className?: string; children?: React.ReactNode }) {
  const [moving, setMoving] = React.useState(false)
  const away = still ? { opacity: 0 } : { width: 0, opacity: 0 }
  return (
    <AnimatePresence initial={false}>
      {children && (
        <motion.div
          // Cut off only while it moves: at rest a focus ring has to show whole.
          className={cn("flex shrink-0 justify-end", moving && "overflow-hidden", className)}
          initial={away}
          animate={{ width: "auto", opacity: 1 }}
          exit={away}
          transition={still ? fade : { width: spring.smooth, opacity: fade }}
          onAnimationStart={() => setMoving(true)}
          onAnimationComplete={() => setMoving(false)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const RADIUS = 11

/** The seconds left in a ring that runs out, and a check once it was called back. */
function Countdown({ entry: { id, version, undo }, held, still }: { entry: ToastEntry; held: boolean; still: boolean }) {
  const { seconds, over } = undo!
  const left = useMotionValue(seconds * 1000)
  const length = useTransform(left, (ms) => ms / (seconds * 1000))
  const [digit, setDigit] = React.useState(seconds)
  useMotionValueEvent(left, "change", (ms) => setDigit(Math.max(1, Math.ceil(ms / 1000))))

  // One value runs the ring and the number, and it stops where it is when the time does.
  React.useEffect(() => {
    if (over) return
    const { ms, runs } = store.left(id)
    left.set(ms)
    if (!runs) return
    const run = animate(left, 0, { duration: ms / 1000, ease: "linear" })
    return () => run.stop()
  }, [id, left, version, held, over])

  return (
    <span aria-hidden className="relative grid size-6 shrink-0 place-items-center">
      <AnimatePresence initial={false}>
        {over ? (
          <motion.span
            key="check"
            className="col-start-1 row-start-1 text-success-foreground"
            initial={still ? { opacity: 0 } : { opacity: 0, scale: 0.6, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={still ? fade : { ...spring.morph, opacity: fade }}
          >
            <CheckCircleIcon className="size-6" />
          </motion.span>
        ) : (
          <motion.span key="ring" className="col-start-1 row-start-1 grid place-items-center" exit={{ opacity: 0, transition: fade }}>
            <svg viewBox="0 0 24 24" fill="none" strokeWidth={2} className="col-start-1 row-start-1 size-6 -rotate-90">
              <circle cx={12} cy={12} r={RADIUS} className="stroke-input" />
              <motion.circle cx={12} cy={12} r={RADIUS} className="stroke-primary" style={{ pathLength: length }} />
            </svg>
            <span className="relative col-start-1 row-start-1 grid size-4 place-items-center overflow-hidden text-xs leading-4 font-medium text-popover-foreground tabular-nums">
              <AnimatePresence initial={false}>
                <motion.span
                  key={digit}
                  className="col-start-1 row-start-1"
                  initial={still ? false : { y: "70%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={still ? { opacity: 0, transition: none } : { y: "-70%", opacity: 0 }}
                  transition={{ ...spring.smooth, opacity: fade }}
                >
                  {digit}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  )
}

type Swipe = { pointer: number; startX: number; startY: number; from: number; on: boolean; seen: { at: number; x: number }[] }

function ToastItem({
  entry,
  spot,
  open,
  front,
  hidden,
  held,
  still,
  align,
  labels,
  onMeasure,
  onDrag,
  onTap,
  onLeave,
  onBack,
}: {
  entry: ToastEntry
  spot: Spot
  open: boolean
  front: boolean
  /** Behind the ones that can be seen. */
  hidden: boolean
  held: boolean
  still: boolean
  align: string
  labels: ToastLabels
  onMeasure: (id: string, size: Size) => void
  onDrag: (on: boolean) => void
  onTap: () => void
  /** It's going, with the focus in it. */
  onLeave: (item: HTMLElement, keyboard: boolean) => void
  /** Back to where they were before they came here. */
  onBack: () => boolean
}) {
  const { id, kind, title, description, action, undo, order } = entry
  const [present, remove] = usePresence()
  const itemRef = React.useRef<HTMLLIElement>(null)
  const contentRef = React.useRef<HTMLDivElement>(null)
  const closeRef = React.useRef<HTMLButtonElement>(null)
  const titleId = React.useId()

  // Where it is lives in motion values, so a finger or the stack never renders it again for every frame.
  const y = useMotionValue(0)
  const scale = useMotionValue(1)
  const width = useMotionValue(0)
  const height = useMotionValue(0)
  const opacity = useMotionValue(0)
  const content = useMotionValue(1)
  const x = useMotionValue(0)
  const swiped = useTransform(x, (value) => (value > 0 ? 1 - Math.min(value / FADED, 1) * 0.75 : 1))
  /** Whether the stack was open when it last went somewhere. Nothing before it came in. */
  const was = React.useRef<boolean>(undefined)
  const thrown = React.useRef(false)
  const swipe = React.useRef<Swipe>(undefined)
  const noClick = React.useRef(false)
  const pointer = React.useRef("mouse")

  // Before the first paint, so it comes in from exactly its own height below.
  React.useLayoutEffect(() => {
    const node = contentRef.current
    if (!node) return
    const measure = () => onMeasure(id, { width: node.offsetWidth, height: node.offsetHeight })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [id, onMeasure])

  React.useLayoutEffect(() => {
    if (!present || spot.height <= 0) return
    const enters = was.current === undefined
    const turns = !enters && was.current !== open
    was.current = open
    if (still) {
      y.jump(spot.y)
      scale.jump(spot.scale)
      width.jump(spot.width)
      height.jump(spot.height)
      animate(opacity, spot.opacity, fade)
      animate(content, spot.content, fade)
      return
    }
    if (enters) {
      y.jump(spot.y + spot.height)
      scale.jump(spot.scale)
      width.jump(spot.width)
      height.jump(spot.height)
      content.jump(spot.content)
      opacity.jump(0)
    }
    const move = turns ? spring.morph : spring.smooth
    animate(y, spot.y, move)
    animate(scale, spot.scale, move)
    if (!enters) {
      animate(width, spot.width, move)
      animate(height, spot.height, move)
    }
    animate(opacity, spot.opacity, enters ? enter : fade)
    animate(content, spot.content, fade)
  }, [content, height, open, opacity, present, scale, spot.content, spot.height, spot.opacity, spot.scale, spot.width, spot.y, still, width, y])

  // It hands the focus on first, then fades. One that was thrown keeps going; the others sink a little.
  React.useEffect(() => {
    if (present) return
    const node = itemRef.current
    if (node) {
      const active = document.activeElement
      if (active && node.contains(active)) onLeave(node, active.matches(":focus-visible"))
      node.setAttribute("inert", "")
    }
    if (!still && !thrown.current) {
      animate(y, y.get() + 10, spring.smooth)
      animate(scale, scale.get() * 0.96, spring.smooth)
    }
    animate(opacity, 0, { duration: thrown.current ? 0.22 : duration.exit, ease: ease.standard }).then(() => remove?.())
  }, [onLeave, opacity, present, remove, scale, still, y])

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    pointer.current = event.pointerType
    noClick.current = false
    if (event.button !== 0 || !present || (event.target as Element).closest("button, a")) return
    // Caught on its way back, it goes on from there.
    x.stop()
    swipe.current = { pointer: event.pointerId, startX: event.clientX, startY: event.clientY, from: x.get(), on: false, seen: [] }
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const now = swipe.current
    if (!now || now.pointer !== event.pointerId) return
    if (!now.on) {
      const across = event.clientX - now.startX
      const down = event.clientY - now.startY
      if (Math.hypot(across, down) < 6) return
      if (Math.abs(down) > Math.abs(across)) {
        swipe.current = undefined
        return
      }
      // It follows from here, so it doesn't jump by what it took to be sure.
      now.on = true
      now.startX = event.clientX
      noClick.current = true
      event.currentTarget.setPointerCapture(event.pointerId)
      window.getSelection()?.removeAllRanges()
      onDrag(true)
    }
    const to = now.from + event.clientX - now.startX
    x.set(to >= 0 ? to : -resist(-to, event.currentTarget.offsetWidth))
    now.seen.push({ at: event.timeStamp, x: to })
    while (now.seen.length > 2 && event.timeStamp - now.seen[0].at > 100) now.seen.shift()
  }

  function onPointerEnd(event: React.PointerEvent<HTMLDivElement>, cancelled: boolean) {
    const now = swipe.current
    if (!now || now.pointer !== event.pointerId) return
    swipe.current = undefined
    if (!now.on) return
    onDrag(false)
    const first = now.seen[0]
    const last = now.seen.at(-1)
    // A finger that stopped before it was lifted doesn't throw.
    const speed =
      cancelled || !first || !last || last.at === first.at || event.timeStamp - last.at > 60 ? 0 : ((last.x - first.x) / (last.at - first.at)) * 1000
    const width = event.currentTarget.offsetWidth
    const at = x.get()
    if (!cancelled && at > 0 && speed > -200 && at + project(speed) > width * 0.4) {
      thrown.current = true
      if (!still) animate(x, width + 40, { ...spring.smooth, velocity: Math.max(speed, 0) })
      store.dismiss(id)
    } else if (still) x.jump(0)
    else animate(x, 0, { ...spring.snappy, velocity: at < 0 ? speed * 0.3 : speed })
  }

  function onClick(event: React.MouseEvent<HTMLDivElement>) {
    if (noClick.current) {
      noClick.current = false
      return
    }
    // A finger can't point, so a tap opens the stack or closes it.
    if (pointer.current !== "mouse" && !(event.target as Element).closest("button, a")) onTap()
  }

  /** The button often goes with what it does, so whoever pressed it with a key is sent on from it. */
  function press(event: React.MouseEvent<HTMLButtonElement>) {
    const keyboard = event.currentTarget.matches(":focus-visible")
    store.act(id)
    if (!keyboard) return
    const next = store.get().find((other) => other.id === id)
    if (next?.undo?.over) {
      if (!onBack()) (document.activeElement as HTMLElement | null)?.blur()
    } else if (next && !next.action) closeRef.current?.focus()
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLLIElement>) {
    if (event.key !== "Escape") return
    event.stopPropagation()
    store.dismiss(id)
  }

  return (
    <motion.li
      ref={itemRef}
      data-slot="toast"
      data-kind={kind}
      inert={hidden}
      className={cn("absolute inset-x-0 bottom-0 origin-top", align)}
      style={{ y, scale, width, height, opacity, zIndex: order }}
      onKeyDown={onKeyDown}
    >
      <motion.div
        className={cn(
          "pointer-events-auto absolute inset-0 touch-pan-y overflow-hidden rounded-xl shadow-popover transition-colors duration-(--press-dur) select-none",
          // The ones behind sit a step back in tone as well.
          front || open ? "bg-popover" : "bg-muted"
        )}
        style={{ x, opacity: swiped }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(event) => onPointerEnd(event, false)}
        onPointerCancel={(event) => onPointerEnd(event, true)}
        onClick={onClick}
      >
        {undo ? (
          <motion.div ref={contentRef} className="flex w-[min(23.25rem,100cqw)] pop-inside items-center gap-3 py-2 pr-2 pl-3" style={{ opacity: content }}>
            <Countdown entry={entry} held={held} still={still} />
            <div className="flex min-h-9 min-w-0 flex-1 items-center">
              <Words id={titleId} title={title} description={description} still={still} />
            </div>
            <ActionSlot still={still}>
              {!undo.over && (
                <Button
                  variant="outline"
                  size="sm"
                  data-undo
                  className="pointer-coarse:h-11"
                  aria-describedby={titleId}
                  aria-keyshortcuts={undo.shortcut ? "Control+Z Meta+Z" : undefined}
                  onClick={press}
                >
                  {undo.label}
                  {undo.shortcut && <KbdGroup aria-hidden keys={["mod", "z"]} className="-mr-1 pointer-coarse:hidden" />}
                </Button>
              )}
            </ActionSlot>
          </motion.div>
        ) : (
          <motion.div
            ref={contentRef}
            className="flex w-[min(22.5rem,100cqw)] pop-inside items-start gap-x-3 gap-y-2 py-3 pr-3 pl-4 @max-[21rem]:flex-wrap"
            style={{ opacity: content }}
          >
            <Icon kind={kind} still={still} />
            <Words id={titleId} title={title} description={description} still={still} />
            <ActionSlot
              still={still}
              // In a narrow one it goes under the words instead of squeezing them.
              className={cn("-my-1.5 @max-[21rem]:order-1 @max-[21rem]:my-0 @max-[21rem]:basis-full @max-[21rem]:justify-start", kind !== "plain" && "@max-[21rem]:pl-7.5")}
            >
              {action && (
                <Button variant="outline" size="sm" className="pointer-coarse:h-11" aria-describedby={titleId} onClick={press}>
                  {action.label}
                </Button>
              )}
            </ActionSlot>
            <Button
              ref={closeRef}
              variant="ghost"
              size="icon-sm"
              className="-my-1.5 -mr-1 pointer-coarse:-my-3 pointer-coarse:-mr-2 pointer-coarse:size-11"
              aria-label={labels.close}
              aria-describedby={titleId}
              onClick={() => store.dismiss(id)}
            >
              <CloseIcon />
            </Button>
          </motion.div>
        )}
      </motion.div>
    </motion.li>
  )
}

const places = {
  "bottom-right": { region: "right-6 max-sm:right-0 max-sm:left-0 max-sm:mx-auto", inside: "right-4", align: "ml-auto max-sm:mr-auto" },
  "bottom-center": { region: "inset-x-0 mx-auto", inside: "inset-x-0 mx-auto", align: "mx-auto" },
  "bottom-left": { region: "left-6 max-sm:right-0 max-sm:left-0 max-sm:mx-auto", inside: "left-4", align: "mr-auto max-sm:ml-auto" },
}

/** Where toasts show. Render it once, in the layout; `toast()` works from anywhere. */
function Toaster({
  id = MAIN,
  position = "bottom-right",
  offset,
  contained = false,
  label = "Notifications",
  labels,
  className,
}: {
  /** For a second one on the page: only toasts with this `toasterId` show in it. */
  id?: string
  position?: keyof typeof places
  /** How far it is from the bottom. */
  offset?: number | string
  /** Inside the nearest positioned parent instead of the window. */
  contained?: boolean
  /** The name of the region. */
  label?: string
  /** What a screen reader says, in another language. */
  labels?: Partial<ToastLabels>
  className?: string
}) {
  const all = React.useSyncExternalStore(store.subscribe, store.get, noneYet)
  const toasts = all.filter(({ toaster }) => toaster === id)
  useToastSounds(toasts)
  const still = useLessMotion()
  const away = React.useSyncExternalStore(onVisibility, () => document.visibilityState === "hidden", () => false)
  const [pointed, setPointed] = React.useState(false)
  const [focused, setFocused] = React.useState(false)
  const [tapped, setTapped] = React.useState(false)
  const [dragged, setDragged] = React.useState(false)
  const [sizes, setSizes] = React.useState<Record<string, Size>>({})
  const regionRef = React.useRef<HTMLElement>(null)
  const listRef = React.useRef<HTMLOListElement>(null)
  /** Where they were before they came in with the keyboard. */
  const from = React.useRef<HTMLElement>(null)
  /** They were brought here by Tab, from the middle of the page. */
  const brought = React.useRef(false)
  const words = { ...english, ...labels }

  if (tapped && toasts.length === 0) setTapped(false)
  const open = toasts.length > 0 && (pointed || focused || tapped)
  const held = open || dragged || away
  const undoable = toasts.find(({ undo }) => undo?.shortcut && !undo.over)?.id
  const counting = toasts.find(({ undo }) => undo && !undo.over)?.id

  // Before the ring of a toast asks whether its time runs.
  React.useLayoutEffect(() => {
    store.hold(id, held)
    return () => store.hold(id, false)
  }, [id, held])

  React.useEffect(() => {
    if (undoable === undefined) return
    const onKey = (event: KeyboardEvent) => {
      const undoes = event.key.toLowerCase() === "z" && (event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey
      // A text field has an undo of its own.
      if (!undoes || event.defaultPrevented || isTyping(event.target)) return
      event.preventDefault()
      store.act(undoable)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [undoable])

  // The page can be long and the time is short, so the first Tab after it comes up goes to its button.
  React.useEffect(() => {
    if (counting === undefined) return
    let first = true
    const onKey = (event: KeyboardEvent) => {
      if (!first || event.key === "Shift") return
      first = false
      const at = document.activeElement
      if (event.key !== "Tab" || event.shiftKey || event.defaultPrevented) return
      // A dialog keeps the focus to itself.
      if (regionRef.current?.contains(at) || at?.closest("[role=dialog], [role=alertdialog], [role=menu]")) return
      const button = regionRef.current?.querySelector<HTMLElement>("[data-undo]")
      if (!button) return
      event.preventDefault()
      button.focus()
      brought.current = true
    }
    const onDown = () => {
      first = false
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDown)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDown)
    }
  }, [counting])

  React.useEffect(() => {
    if (!tapped) return
    const onDown = (event: PointerEvent) => {
      if (!regionRef.current?.contains(event.target as Node)) setTapped(false)
    }
    document.addEventListener("pointerdown", onDown)
    return () => document.removeEventListener("pointerdown", onDown)
  }, [tapped])

  const measure = React.useCallback((toast: string, size: Size) => {
    setSizes((now) => (now[toast]?.width === size.width && now[toast].height === size.height ? now : { ...now, [toast]: size }))
  }, [])

  const tidy = React.useCallback(() => {
    const there = new Set(store.get().map((entry) => entry.id))
    setSizes((now) => Object.fromEntries(Object.entries(now).filter(([toast]) => there.has(toast))))
  }, [])

  const goBack = React.useCallback(() => {
    if (!from.current?.isConnected) return false
    from.current.focus()
    return !regionRef.current?.contains(document.activeElement)
  }, [])

  /** With the keyboard it's the next toast, and with none left where they were before. */
  const handOn = React.useCallback(
    (leaving: HTMLElement, keyboard: boolean) => {
      const items = Array.from(listRef.current?.children ?? []) as HTMLElement[]
      const others = items.filter((item) => item !== leaving && !item.hasAttribute("inert"))
      const next = others.find((item) => items.indexOf(item) > items.indexOf(leaving)) ?? others.at(-1)
      const button = next?.querySelector<HTMLElement>("button")
      if (keyboard && button) button.focus()
      else if (!keyboard || !goBack()) (document.activeElement as HTMLElement | null)?.blur()
    },
    [goBack]
  )

  /** And Tab takes them back to where they were. */
  function onKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key !== "Tab" || !brought.current) return
    const buttons = [...event.currentTarget.querySelectorAll<HTMLElement>("li:not([inert]) button")]
    if (document.activeElement === buttons.at(event.shiftKey ? 0 : -1) && goBack()) event.preventDefault()
  }

  const { spots, height } = placed(toasts, sizes, open)
  const { region, inside, align } = places[position]

  return (
    <section
      ref={regionRef}
      data-slot="toaster"
      aria-label={label}
      className={cn(
        "pointer-events-none w-[min(23.25rem,100%-1.5rem)] print:hidden",
        // Over a dialog, since it's often about what was just done in one.
        contained ? "absolute bottom-4 z-10" : "fixed bottom-6 z-60 max-sm:bottom-4",
        contained ? inside : region,
        className
      )}
      style={offset === undefined ? undefined : { bottom: offset }}
      onFocus={(event) => {
        const before = event.relatedTarget
        if (!event.currentTarget.contains(before)) from.current = before instanceof HTMLElement ? before : null
        // Pressing a button with the mouse doesn't keep it open.
        if (event.target.matches(":focus-visible")) setFocused(true)
      }}
      onBlur={(event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return
        setFocused(false)
        brought.current = false
      }}
      onKeyDown={onKeyDown}
    >
      {/* What a screen reader says, once for each toast and once more when one changes. */}
      <div aria-live="polite" className="sr-only">
        {toasts.map(({ id, kind, title, description, undo }) => (
          <p key={id}>
            {[
              kind === "plain" ? title : `${words[kind]}: ${title}`,
              description,
              undo && !undo.over && words.undoWithin.replace("{seconds}", String(undo.seconds)),
            ]
              .filter(Boolean)
              .join(" ")}
          </p>
        ))}
      </div>
      <ol
        ref={listRef}
        // Nothing to read out here, but a dialog that's open hides whatever isn't live from a screen reader, and the buttons have to stay.
        aria-live="off"
        // No toast is wider than this. Open, it covers the gaps; closed, only the toasts are in the way of the page.
        className={cn("@container relative", open && "pointer-events-auto")}
        style={{ height }}
        onPointerEnter={(event) => event.pointerType === "mouse" && setPointed(true)}
        onPointerMove={(event) => event.pointerType === "mouse" && setPointed(true)}
        onPointerLeave={(event) => event.pointerType === "mouse" && setPointed(false)}
      >
        <AnimatePresence onExitComplete={tidy}>
          {toasts.map((entry, index) => (
            <ToastItem
              key={entry.id}
              entry={entry}
              spot={spots[index]}
              open={open}
              front={index === 0}
              hidden={index >= SEEN}
              held={held}
              still={still}
              align={align}
              labels={words}
              onMeasure={measure}
              onDrag={setDragged}
              onTap={() => setTapped((on) => !on)}
              onLeave={handOn}
              onBack={goBack}
            />
          ))}
        </AnimatePresence>
      </ol>
    </section>
  )
}

export { toast, Toaster }
