"use client"

import * as React from "react"
import { cn } from "cn"
import {
  AltArrowDownIcon,
  AltArrowLeftIcon,
  AltArrowRightIcon,
  AltArrowUpIcon,
  CalendarMinimalisticIcon,
  CloseIcon,
} from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover"
import { addDays, addMonths, dayKey, daysIn, isBetween, readDate, spanOf, yearOffset, type Precision } from "@/lib/dates"
import { lessMotion } from "@/lib/less-motion"

// ── Words ───────────────────────────────────────────────────────────────────

const english = {
  /** What the calendar is called, and the field while it's empty. */
  pick: { day: "Pick a date", month: "Pick a month", year: "Pick a year" },
  now: { day: "Today", month: "This month", year: "This year" },
  back: { day: "Previous month", month: "Previous year", year: "Earlier years" },
  on: { day: "Next month", month: "Next year", year: "Later years" },
  /** On top of the calendar, for what isn't picked yet. */
  month: "Month",
  year: "Year",
  changeMonth: "Change the month",
  changeYear: "Change the year",
  clear: "Clear the date",
  /** Beside the calendar, so people know they can. */
  type: (example: string) => `Or type ${example}`,
  /** Under the field, when what was typed can't be read. */
  unread: (example: string) => `Type it like ${example}`,
  /** The same, when there's no such day. */
  missing: "This date doesn't exist",
  /** And when it can't be picked. */
  closed: "This one can't be picked",
}

type DatePickerLabels = typeof english

const thai: DatePickerLabels = {
  pick: { day: "เลือกวันที่", month: "เลือกเดือน", year: "เลือกปี" },
  now: { day: "วันนี้", month: "เดือนนี้", year: "ปีนี้" },
  back: { day: "เดือนก่อนหน้า", month: "ปีก่อนหน้า", year: "ปีที่เก่ากว่า" },
  on: { day: "เดือนถัดไป", month: "ปีถัดไป", year: "ปีที่ใหม่กว่า" },
  month: "เดือน",
  year: "ปี",
  changeMonth: "เปลี่ยนเดือน",
  changeYear: "เปลี่ยนปี",
  clear: "ล้างวันที่",
  type: (example) => `หรือพิมพ์ ${example}`,
  unread: (example) => `ลองพิมพ์แบบ ${example}`,
  missing: "ไม่มีวันที่นี้ในปฏิทิน",
  closed: "วันที่นี้เลือกไม่ได้",
}

const wordsFor = (locale: string, labels?: Partial<DatePickerLabels>): DatePickerLabels => ({
  ...(locale.startsWith("th") ? thai : english),
  ...labels,
})

const formats: Record<Precision, Intl.DateTimeFormatOptions> = {
  day: { day: "numeric", month: "short", year: "numeric" },
  month: { month: "long", year: "numeric" },
  year: { year: "numeric" },
}

const say = (date: Date, locale: string, format: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale, format).format(date)

/** A date typed in numbers, to show how. The 14th can't be taken for a month. */
function exampleOf(locale: string, precision: Precision, year: number) {
  const date = new Date(year, 1, 14)
  if (precision === "year") return String(date.getFullYear() + yearOffset(locale))
  return say(date, locale, { ...(precision === "day" && { day: "numeric" }), month: "numeric", year: "numeric" })
}

// ── Today ───────────────────────────────────────────────────────────────────

// Read again when they come back to the page, which may be the next morning.
function onReturn(notify: () => void) {
  window.addEventListener("focus", notify)
  return () => window.removeEventListener("focus", notify)
}

/** Theirs, or the one given. The server doesn't know what day it is for them. */
function useToday(given?: Date) {
  const key = React.useSyncExternalStore(onReturn, () => dayKey(new Date()), () => "")
  if (given) return given
  const [year, month, day] = key.split("-").map(Number)
  return key ? new Date(year, month - 1, day) : undefined
}

// ── Calendar ────────────────────────────────────────────────────────────────

type DateRules = {
  /** What can be picked: a day, a whole month or a whole year. */
  precision?: Precision
  /** What it starts with while nothing is picked. From "year", it goes on to the month and then the day. */
  startWith?: Precision
  min?: Date
  max?: Date
  /** Days, months or years that can't be picked, such as holidays. */
  unavailable?: (date: Date) => boolean
  /** Dates are written the way this language does. */
  locale?: string
  /** 0 for Sunday, 1 for Monday. */
  weekStartsOn?: 0 | 1
  /** For a day that isn't the real one, in a demo or a test. */
  today?: Date
  /** English and Thai come with it. */
  labels?: Partial<DatePickerLabels>
}

type Cell = {
  date: Date
  text: string
  /** The whole date, for a screen reader. */
  name: string
  picked: boolean
  now: boolean
  /** Of the month before or after. */
  quiet?: boolean
  off: boolean
}

/** What a key moves by, in days, months or years. Page Up and Page Down go a step up. */
const steps: Record<Precision, { row: number; page: (date: Date, by: number, far: boolean) => Date; add: typeof addDays }> = {
  day: { row: 7, page: (date, by, far) => addMonths(date, far ? by * 12 : by), add: addDays },
  month: { row: 3, page: (date, by) => addMonths(date, by * 12), add: addMonths },
  year: { row: 5, page: (date, by) => addMonths(date, by * 120), add: (date, by) => addMonths(date, by * 12) },
}

/** How what comes next comes in: closer, further away, or from the side it was on. */
const moves = {
  in: "zoom-in-90",
  out: "zoom-in-110",
  back: "slide-in-from-left-4",
  on: "slide-in-from-right-4",
}

const cellLook = {
  day: "size-(--date-day) rounded-full",
  month: "h-10 rounded-md",
  year: "h-8 rounded-md",
}

/**
 * A calendar to pick from. The month and the year on top are buttons: each
 * opens all of them at once, so a birthday is three presses away and not
 * hundreds. It stands on its own in a page, or opens under a `DatePicker`.
 */
function DateCalendar({
  value,
  onValueChange,
  precision = "day",
  startWith = precision,
  min,
  max,
  unavailable,
  locale = "en-US",
  weekStartsOn = 0,
  today: given,
  labels,
  hint,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> &
  DateRules & {
    value?: Date
    onValueChange?: (value: Date) => void
    /** At the bottom, beside Today. */
    hint?: React.ReactNode
  }) {
  const words = wordsFor(locale, labels)
  const today = useToday(given)
  const id = React.useId()
  const body = React.useRef<HTMLDivElement>(null)

  const [view, setView] = React.useState<Precision>(value ? precision : startWith)
  // Where the years lead to: back to where they were opened.
  const [after, setAfter] = React.useState(precision)
  // What it still asks for, one after the other, when it starts with the year.
  const [missing, setMissing] = React.useState<Precision[]>(() => (value ? [] : asked(startWith, precision)))
  const [moved, setMoved] = React.useState<Date>()
  const [move, setMove] = React.useState<keyof typeof moves>()
  // Which ends of the years are in sight: "start", "end", both or none.
  const [ends, setEnds] = React.useState("")

  // A date from outside, such as one that's being typed, is shown right away.
  const [last, setLast] = React.useState(value?.getTime())
  if (last !== value?.getTime()) {
    setLast(value?.getTime())
    setMoved(undefined)
    setMove(undefined)
    if (value) {
      setView(precision)
      setMissing([])
    }
  }

  const clamp = (date: Date) => (min && date < min ? min : max && date > max ? max : date)
  const here = moved ?? value ?? today
  // The date the keys are on. The month and the year in sight are its own.
  const cursor = here && clamp(here)
  const isOff = (date: Date, unit: Precision) =>
    !isBetween(date, unit, min, max) || (unit === precision && !!unavailable?.(spanOf(date, unit)[0]))

  // The keys go on from the same place in what comes next.
  const follow = React.useRef(false)
  React.useLayoutEffect(() => {
    if (!follow.current) return
    follow.current = false
    body.current?.querySelector<HTMLElement>("[data-cursor]")?.focus({ preventScroll: true })
  })

  function show(next: Precision, date: Date) {
    follow.current = true
    setMove(units.indexOf(next) > units.indexOf(view) ? "in" : "out")
    setMoved(date)
    setView(next)
  }

  function turn(date: Date) {
    if (!cursor) return
    const next = clamp(date)
    const [from, to] = [cursor, next].map((day) => dayKey(spanOf(day, view === "day" ? "month" : "year")[0]))
    if (from !== to) setMove(to > from ? "on" : "back")
    setMoved(next)
  }

  function choose(date: Date) {
    if (!cursor || isOff(date, view)) return
    if (view === precision) {
      onValueChange?.(precision === "day" ? date : spanOf(date, precision)[0])
      return
    }
    const rest = missing.filter((unit) => unit !== view)
    setMissing(rest)
    show(rest[0] ?? (view === "month" ? "day" : after), clamp(date))
  }

  function open(next: "month" | "year") {
    if (!cursor) return
    if (view === next) {
      setMissing([])
      show(precision, cursor)
      return
    }
    if (next === "year") setAfter(view)
    show(next, cursor)
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (!cursor || !(event.target as Element).closest("[data-cursor]")) return
    const { row, page, add } = steps[view]
    const column =
      view === "day"
        ? (cursor.getDay() - weekStartsOn + 7) % 7
        : view === "month"
          ? cursor.getMonth() % 3
          : (cursor.getFullYear() + yearOffset(locale)) % 5
    const next = {
      ArrowLeft: () => add(cursor, -1),
      ArrowRight: () => add(cursor, 1),
      ArrowUp: () => add(cursor, -row),
      ArrowDown: () => add(cursor, row),
      Home: () => add(cursor, -column),
      End: () => add(cursor, row - 1 - column),
      PageUp: () => page(cursor, -1, event.shiftKey),
      PageDown: () => page(cursor, 1, event.shiftKey),
    }[event.key]
    if (!next) return
    event.preventDefault()
    follow.current = true
    turn(next())
  }

  const monthName = cursor && say(cursor, locale, { month: "long" })
  const yearName = cursor && String(cursor.getFullYear() + yearOffset(locale))
  const nearby = (by: number) => {
    if (!cursor || view === "year") return undefined
    const date = addMonths(cursor, view === "day" ? by : by * 12)
    return isBetween(date, view === "day" ? "month" : "year", min, max) ? date : undefined
  }

  // Years are a list to scroll, so the arrows scroll it.
  const arrow = (by: 1 | -1) => {
    const Icon = view === "year" ? (by < 0 ? AltArrowUpIcon : AltArrowDownIcon) : by < 0 ? AltArrowLeftIcon : AltArrowRightIcon
    const date = nearby(by)
    const stuck = view === "year" ? ends.includes(by < 0 ? "start" : "end") : !date
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        data-sound="tick"
        // Not `disabled`: that would drop the focus of someone pressing it.
        aria-disabled={stuck || undefined}
        aria-label={words[by < 0 ? "back" : "on"][view]}
        className="aria-disabled:pointer-events-none aria-disabled:opacity-40"
        onClick={() => {
          if (date) turn(date)
          if (view === "year") {
            const list = body.current?.querySelector("[data-slot=date-years]")
            list?.scrollBy({ top: by * list.clientHeight * 0.8, behavior: lessMotion() ? "auto" : "smooth" })
          }
        }}
      >
        <Icon className="text-icon" />
      </Button>
    )
  }

  return (
    <div data-slot="date-calendar" className={cn("w-63 max-w-full text-sm text-foreground [--date-day:calc(var(--spacing)*9)]", className)} {...props}>
      <div className="mb-1.5 flex h-9 items-center justify-between pointer-coarse:h-10">
        <div className="-ml-1 flex min-w-0 items-center">
          {precision !== "year" ? (
            <>
              {precision === "day" && (
                <Title name={words.changeMonth} open={view === "month"} controls={id} onClick={() => open("month")}>
                  {missing.includes("month") ? words.month : monthName}
                </Title>
              )}
              <Title name={words.changeYear} open={view === "year"} controls={id} onClick={() => open("year")}>
                {missing.includes("year") ? words.year : yearName}
              </Title>
            </>
          ) : (
            <span className="px-2 font-medium">{words.pick.year}</span>
          )}
        </div>
        <div className="-mr-1 flex shrink-0 items-center">
          {arrow(-1)}
          {arrow(1)}
        </div>
        <span aria-live="polite" className="sr-only">
          {move === "back" || move === "on" ? (view === "day" ? `${monthName} ${yearName}` : yearName) : ""}
        </span>
      </div>

      {/* As tall for months and years as for days, so nothing jumps. */}
      <div ref={body} id={id} onKeyDown={onKeyDown} className="relative h-[calc(var(--spacing)*7+var(--date-day)*6)] overflow-hidden">
        {cursor && (
          <div
            key={`${view} ${view === "day" ? dayKey(cursor).slice(0, 7) : view === "month" ? cursor.getFullYear() : ""}`}
            className={cn(
              "h-full ease-smooth-out animation-duration-[220ms] motion-reduce:animate-none",
              move && cn("animate-in fade-in-0", moves[move])
            )}
          >
            {view === "day" && (
              <Days
                {...{ cursor, value, today, locale, weekStartsOn, isOff }}
                label={`${monthName} ${yearName}`}
                onPick={choose}
              />
            )}
            {view === "month" && (
              <Grid
                label={words.pick.month}
                unit="month"
                columns={3}
                cursor={cursor}
                onPick={choose}
                className="grid-cols-3 content-around gap-x-1"
                cells={Array.from({ length: 12 }, (_, month) => {
                  const year = cursor.getFullYear()
                  const date = new Date(year, month, Math.min(cursor.getDate(), daysIn(year, month)))
                  return {
                    date,
                    text: say(date, locale, { month: "long" }),
                    name: say(date, locale, { month: "long", year: "numeric" }),
                    picked: sameUnit(date, value, "month"),
                    now: sameUnit(date, today, "month"),
                    off: isOff(date, "month"),
                  }
                })}
              />
            )}
            {view === "year" && (
              <Years {...{ cursor, value, today, min, max, locale, isOff }} label={words.pick.year} onPick={choose} onEnds={setEnds} />
            )}
          </div>
        )}
      </div>

      {(hint || (today && startWith === precision && !isOff(today, precision))) && (
        <div className="mt-2 flex min-h-8 items-center justify-between gap-3 border-t pt-2">
          {today && startWith === precision && !isOff(today, precision) && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              data-sound="select"
              className="-ml-1 px-2 text-link hover:text-link"
              onClick={() => {
                setMoved(undefined)
                setMove(undefined)
                setView(precision)
                onValueChange?.(spanOf(today, precision)[0])
              }}
            >
              {words.now[precision]}
            </Button>
          )}
          {hint && <span className="ml-auto truncate pr-1 text-xs leading-5 text-muted-foreground">{hint}</span>}
        </div>
      )}
    </div>
  )
}

const units: Precision[] = ["year", "month", "day"]

/** What comes before the last thing to pick, from where it starts. */
const asked = (from: Precision, to: Precision) => units.slice(units.indexOf(from), units.indexOf(to))

const sameUnit = (a: Date, b: Date | undefined, unit: Precision) =>
  !!b && dayKey(spanOf(a, unit)[0]) === dayKey(spanOf(b, unit)[0])

/** The month or the year in sight. Pressing it shows all of them. */
function Title({
  name,
  open,
  controls,
  children,
  ...props
}: React.ComponentProps<"button"> & { name: string; open: boolean; controls: string }) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      data-sound="tick"
      aria-expanded={open}
      aria-controls={controls}
      className="gap-1 px-2 text-foreground tabular-nums aria-expanded:bg-info aria-expanded:text-info-foreground"
      {...props}
    >
      <span className="sr-only">{name}: </span>
      {children}
      <AltArrowDownIcon
        aria-hidden
        className={cn("size-3.5 text-icon transition-[rotate] duration-(--press-dur) motion-reduce:transition-none", open && "rotate-180")}
      />
    </Button>
  )
}

/** Days, months or years. One of them is in the tab order; the arrow keys move from there. */
function Grid({
  label,
  unit,
  columns,
  cells,
  cursor,
  onPick,
  className,
  before,
}: {
  label: string
  unit: Precision
  columns: number
  /** undefined leaves the place empty. */
  cells: (Cell | undefined)[]
  cursor: Date
  onPick: (date: Date) => void
  className?: string
  before?: React.ReactNode
}) {
  const rows = Array.from({ length: Math.ceil(cells.length / columns) }, (_, row) =>
    cells.slice(row * columns, (row + 1) * columns)
  )
  return (
    <div role="grid" aria-label={label} className={cn("grid h-full", className)}>
      {before}
      {rows.map((row, index) => (
        <div key={index} role="row" className="contents">
          {row.map((cell, column) => {
            if (!cell) return <span key={column} role="gridcell" />
            const { date, text, name, picked, now, quiet, off } = cell
            const current = !quiet && sameUnit(date, cursor, unit)
            return (
              <button
                key={column}
                type="button"
                role="gridcell"
                data-sound="select"
                aria-label={name}
                aria-selected={picked}
                aria-current={now ? "date" : undefined}
                aria-disabled={off || undefined}
                data-cursor={current ? "" : undefined}
                tabIndex={current ? 0 : -1}
                onClick={() => onPick(date)}
                className={cn(
                  "relative grid place-items-center self-center tabular-nums transition-[color,background-color] duration-(--press-dur) hover:bg-accent aria-disabled:cursor-default aria-disabled:text-faint-foreground aria-disabled:hover:bg-transparent aria-selected:bg-primary aria-selected:font-medium aria-selected:text-primary-foreground aria-selected:hover:bg-primary-hover",
                  // The focus ring stays inside, or the edge of the calendar would cut it.
                  "[--focus-outline-offset:-2px] aria-selected:[--focus-outline-offset:-4px] aria-selected:[--focus-outline:var(--primary-foreground)]",
                  cellLook[unit],
                  quiet && "text-muted-foreground",
                  now && "font-medium"
                )}
              >
                {text}
                {now && <span aria-hidden className="absolute bottom-1 size-1 rounded-full bg-current" />}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}

type ViewProps = Pick<DateRules, "today" | "min" | "max"> & {
  label: string
  cursor: Date
  value?: Date
  locale: string
  isOff: (date: Date, unit: Precision) => boolean
  onPick: (date: Date) => void
}

/** Always six weeks, so the calendar keeps its height. */
function Days({ label, cursor, value, today, locale, weekStartsOn, isOff, onPick }: ViewProps & { weekStartsOn: 0 | 1 }) {
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1)
  const start = addDays(first, -((first.getDay() - weekStartsOn + 7) % 7))
  return (
    <Grid
      label={label}
      unit="day"
      columns={7}
      cursor={cursor}
      onPick={onPick}
      className="grid-cols-7 grid-rows-[calc(var(--spacing)*7)_repeat(6,var(--date-day))] justify-items-center"
      before={Array.from({ length: 7 }, (_, index) => {
        const day = addDays(start, index)
        // "Su" and "Mo" where one letter would be the same for two of them.
        const name = locale.startsWith("en")
          ? say(day, locale, { weekday: "short" }).slice(0, 2)
          : say(day, locale, { weekday: "narrow" })
        return (
          <span key={index} aria-hidden className="grid place-items-center text-xs text-muted-foreground">
            {name}
          </span>
        )
      })}
      cells={Array.from({ length: 42 }, (_, index) => {
        const date = addDays(start, index)
        return {
          date,
          text: String(date.getDate()),
          name: say(date, locale, { dateStyle: "full" }),
          picked: sameUnit(date, value, "day"),
          now: sameUnit(date, today, "day"),
          quiet: date.getMonth() !== cursor.getMonth(),
          off: isOff(date, "day"),
        }
      })}
    />
  )
}

function endsOf(box: HTMLElement) {
  const start = box.scrollTop <= 1 ? "start" : ""
  return box.scrollTop + box.clientHeight >= box.scrollHeight - 1 ? `${start} end` : start
}

/** All the years there are to pick, five to a row, so each column keeps its last digit. */
function Years({
  label,
  cursor,
  value,
  today,
  min,
  max,
  locale,
  isOff,
  onPick,
  onEnds,
}: ViewProps & { onEnds: (ends: string) => void }) {
  const list = React.useRef<HTMLDivElement>(null)
  const offset = yearOffset(locale)
  const [here, now] = [cursor.getFullYear(), (today ?? cursor).getFullYear()]
  const from = Math.min(min?.getFullYear() ?? now - 100, here)
  const to = Math.max(max?.getFullYear() ?? now + 20, here)
  const start = from - ((from + offset) % 5)

  // The one they're on starts in the middle. After that it only has to be in sight.
  const placed = React.useRef(false)
  React.useLayoutEffect(() => {
    const box = list.current
    const cell = box?.querySelector<HTMLElement>("[data-cursor]")
    if (!box || !cell) return
    const top = cell.offsetTop
    const middle = top - (box.clientHeight - cell.offsetHeight) / 2
    const margin = cell.offsetHeight
    if (!placed.current || top < box.scrollTop + margin || top + 2 * margin > box.scrollTop + box.clientHeight) box.scrollTop = middle
    placed.current = true
    onEnds(endsOf(box))
  }, [here, onEnds])

  return (
    <div
      ref={list}
      data-slot="date-years"
      onScroll={(event) => onEnds(endsOf(event.currentTarget))}
      // The fades and the row cut in half say that there's more.
      className="relative h-full overflow-y-auto overscroll-contain fade-edges [scrollbar-width:none]"
    >
      <Grid
        label={label}
        unit="year"
        columns={5}
        cursor={cursor}
        onPick={onPick}
        className="h-auto auto-rows-[calc(var(--spacing)*9)] grid-cols-5 gap-x-0.5 py-3"
        cells={Array.from({ length: to - start + 1 }, (_, index) => {
          const year = start + index
          if (year < from) return undefined
          const date = new Date(year, cursor.getMonth(), Math.min(cursor.getDate(), daysIn(year, cursor.getMonth())))
          return {
            date,
            text: String(year + offset),
            name: say(date, locale, { year: "numeric" }),
            picked: sameUnit(date, value, "year"),
            now: sameUnit(date, today, "year"),
            off: isOff(date, "year"),
          }
        })}
      />
    </div>
  )
}

// ── Field ───────────────────────────────────────────────────────────────────

/**
 * A field for a date. Type it, or pick it from the calendar that opens below:
 * the calendar shows what's typed as it's typed.
 */
function DatePicker({
  value,
  onValueChange,
  precision = "day",
  startWith = precision,
  min,
  max,
  unavailable,
  locale = "en-US",
  weekStartsOn,
  today: given,
  labels,
  format = formats[precision],
  placeholder,
  name,
  required,
  disabled,
  className,
  "aria-invalid": invalid,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "onChange" | "type" | "min" | "max"> &
  DateRules & {
    value?: Date
    /** undefined when the field is emptied, or holds something that isn't a date. */
    onValueChange?: (value: Date | undefined) => void
    /** How the date is written once it's picked. */
    format?: Intl.DateTimeFormatOptions
  }) {
  const words = wordsFor(locale, labels)
  const today = useToday(given)
  const id = React.useId()
  const group = React.useRef<HTMLDivElement>(null)
  const input = React.useRef<HTMLInputElement>(null)
  const panel = React.useRef<HTMLDivElement>(null)
  // From the keyboard, the calendar opens with the keys in it.
  const enter = React.useRef(false)
  const [open, setOpen] = React.useState(false)
  // What they're typing. Without it the field shows the value.
  const [text, setText] = React.useState<string>()
  const [problem, setProblem] = React.useState<string>()

  // A value from outside takes the place of what was typed.
  const [last, setLast] = React.useState(value?.getTime())
  if (last !== value?.getTime()) {
    setLast(value?.getTime())
    setText(undefined)
    setProblem(undefined)
  }

  const allowed = (date: Date) => isBetween(date, precision, min, max) && !unavailable?.(date)
  const read = (typed: string) => today && readDate(typed, { locale, precision, today, min, max })
  const typed = text === undefined ? undefined : read(text)
  // One they could mean: long ago for a birthday, still to come for a deadline.
  const now = today?.getFullYear() ?? 1990
  const years = [...(startWith === "year" ? [1990] : []), now, now + 1, now - 1]
  const example = exampleOf(locale, precision, years.find((year) => isBetween(new Date(year, 1, 14), precision, min, max)) ?? now)

  function save(next: Date | undefined, keep?: string) {
    // What can't be read stays, to be put right, but it's not a date.
    setText(keep)
    setLast(next?.getTime())
    if (next?.getTime() !== value?.getTime()) onValueChange?.(next)
  }

  /** Closes the calendar, with the keys back in the field. */
  function leave() {
    input.current?.focus()
    setOpen(false)
  }

  /** Takes what was typed. Says whether it's a date; if not, Escape can still put the old one back until they leave. */
  function finish(leaving = true) {
    if (text === undefined) return true
    if (text.trim() === "") {
      setProblem(undefined)
      save(undefined)
      return true
    }
    const date = read(text)
    const wrong =
      date === null ? words.missing : !date ? words.unread(example) : !allowed(date) ? words.closed : undefined
    setProblem(wrong)
    if (!wrong || leaving) save(wrong ? undefined : (date ?? undefined), wrong && text)
    return !wrong
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      if (open) panel.current?.querySelector<HTMLElement>("[data-cursor]")?.focus()
      enter.current = !open
      setOpen(true)
    }
    if (event.key === "Enter" && (open || text !== undefined)) {
      // The first Enter is for the date, the next one for the form.
      event.preventDefault()
      if (finish(false)) setOpen(false)
    }
  }

  return (
    <Popover
      open={open && !disabled}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) finish()
      }}
    >
      <div data-slot="date-picker" className={cn("w-full min-w-0", className)}>
        <PopoverAnchor asChild>
          <InputGroup
            ref={group}
            // A finger gets the calendar without a keyboard over half of it. Another tap brings the keyboard.
            onPointerDown={(event) =>
              input.current?.setAttribute("inputmode", event.pointerType === "touch" && !open ? "none" : "text")
            }
            onClick={(event) => {
              if (disabled || (event.target as Element).closest("button")) return
              if (!open) input.current?.select()
              setOpen(true)
            }}
          >
            <InputGroupAddon>
              <CalendarMinimalisticIcon aria-hidden className="text-icon" />
            </InputGroupAddon>
            <InputGroupInput
              {...props}
              ref={input}
              role="combobox"
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls={open ? `${id}-calendar` : undefined}
              aria-invalid={problem ? true : invalid}
              aria-errormessage={problem ? `${id}-problem` : undefined}
              aria-required={required || undefined}
              autoComplete="off"
              spellCheck={false}
              disabled={disabled}
              placeholder={placeholder ?? words.pick[precision]}
              value={text ?? (value ? say(value, locale, format) : "")}
              className="tabular-nums"
              onChange={(event) => {
                setText(event.target.value)
                setProblem(undefined)
                setOpen(true)
              }}
              onKeyDown={onKeyDown}
              onBlur={(event) => {
                // Still here: they went into the calendar, or to another window.
                if (panel.current?.contains(event.relatedTarget) || document.activeElement === event.currentTarget) return
                finish()
              }}
            />
            <InputGroupAddon align="inline-end">
              {(value || text) && !required && !disabled ? (
                <InputGroupButton
                  size="icon-xs"
                  aria-label={words.clear}
                  onClick={() => {
                    setProblem(undefined)
                    save(undefined)
                    input.current?.focus()
                  }}
                >
                  <CloseIcon className="text-icon" />
                </InputGroupButton>
              ) : (
                <AltArrowDownIcon aria-hidden className="size-4 text-icon" />
              )}
            </InputGroupAddon>
          </InputGroup>
        </PopoverAnchor>
        {/* While the calendar is open it would cover this, so it says it itself. */}
        {problem && !open && (
          <p id={`${id}-problem`} role="alert" className="mt-1.5 text-xs leading-5 text-destructive">
            {problem}
          </p>
        )}
        {name && <input type="hidden" name={name} disabled={disabled} value={value ? dayKey(value).slice(0, { day: 10, month: 7, year: 4 }[precision]) : ""} />}
      </div>
      <PopoverContent
        ref={panel}
        id={`${id}-calendar`}
        align="start"
        collisionPadding={8}
        aria-label={words.pick[precision]}
        className="max-h-(--radix-popover-content-available-height) w-auto max-w-[calc(100vw-1rem)] gap-0 overflow-hidden p-0"
        onOpenAutoFocus={(event) => {
          // The mouse leaves the keys in the field, to type.
          event.preventDefault()
          if (enter.current) panel.current?.querySelector<HTMLElement>("[data-cursor]")?.focus()
          enter.current = false
        }}
        onInteractOutside={(event) => {
          if (group.current?.contains(event.target as Node)) event.preventDefault()
        }}
        onEscapeKeyDown={(event) => {
          // Back to what it was, whatever they typed.
          event.preventDefault()
          setText(undefined)
          setProblem(undefined)
          leave()
        }}
        onCloseAutoFocus={(event) => event.preventDefault()}
      >
        <div className="flex min-h-0 flex-1 flex-col pop-inside">
          <div className="min-h-0 overflow-y-auto bg-inherit p-3">
            <DateCalendar
              value={typed ?? value}
              onValueChange={(date) => {
                setProblem(undefined)
                save(date)
                leave()
              }}
              hint={
                problem ? (
                  <span id={`${id}-problem`} role="alert" className="text-destructive">
                    {problem}
                  </span>
                ) : (
                  words.type(example)
                )
              }
              {...{ precision, startWith, min, max, unavailable, locale, weekStartsOn, today: given, labels }}
              // So that it fits above or below the field in a low window.
              className="[@media(max-height:47.5rem)_and_(pointer:fine)]:[--date-day:calc(var(--spacing)*8)]"
            />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { DateCalendar, DatePicker, type DatePickerLabels }
