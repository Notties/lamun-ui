"use client"

import * as React from "react"
import { cn } from "cn"
import {
  AltArrowDownIcon,
  AltArrowLeftIcon,
  AltArrowRightIcon,
  ArrowDownIcon,
  ArrowUpIcon,
  SliderVerticalMinimalisticIcon,
} from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type DataTableColumn<Row> = {
  id: string
  header: string
  icon?: React.ReactNode
  cell: (row: Row) => React.ReactNode
  /** What it sorts by. A column without it can't be sorted. */
  sort?: (row: Row) => string | number | null | undefined
  /** Which way the first click goes: the latest date and the biggest amount first. */
  first?: "ascending" | "descending"
  align?: "start" | "end"
  /** Its cell opens the row. Give it to the column that names the row. */
  opens?: boolean
  /** Always there: it isn't in the list of columns to hide. */
  fixed?: boolean
  /** For its cells. The heading takes all of it but the padding above and below, and always sits on one line. */
  className?: string
}

type DataTableSort = { column: string; descending: boolean }

/**
 * The rows in the order of a column. Words go by the alphabet of `locale`,
 * and rows without a value stay at the end whichever way it goes.
 */
function sortRows<Row>(
  rows: Row[],
  columns: DataTableColumn<Row>[],
  sort: DataTableSort | undefined,
  locale?: string
): Row[] {
  const value = columns.find(({ id }) => id === sort?.column)?.sort
  if (!sort || !value) return rows
  const words = new Intl.Collator(locale, { numeric: true })
  return rows
    .map((row) => ({ row, value: value(row) }))
    .sort((a, b) => {
      if (a.value == null || b.value == null) {
        return Number(a.value == null) - Number(b.value == null)
      }
      const order =
        typeof a.value === "number" && typeof b.value === "number"
          ? a.value - b.value
          : words.compare(String(a.value), String(b.value))
      return sort.descending ? -order : order
    })
    .map(({ row }) => row)
}

/** Where a row is when some of them are part of others. */
type DataTableNest = {
  /** How many it's under. One at the top is under none. */
  depth: number
  /** For each of those, and itself: whether there's another after it on the same level. */
  more: boolean[]
  /** How many are right under it. */
  under: number
  /** Whether those are shown. */
  open: boolean
}

/**
 * Rows that are part of others, as a list to show from top to bottom: each is
 * followed by the ones under it, unless it's shut. `order` puts the ones of a
 * level in order, so sorting never takes a row away from what it's part of.
 */
function nestRows<Row>(
  rows: Row[],
  {
    rowKey,
    parentKey,
    order = (level) => level,
    shut = [],
  }: {
    rowKey: (row: Row) => string
    /** The row it's part of. One whose row isn't there stands at the top. */
    parentKey: (row: Row) => string | undefined
    order?: (level: Row[]) => Row[]
    shut?: string[]
  }
): { row: Row; nest: DataTableNest }[] {
  const keys = new Set(rows.map(rowKey))
  const levels = new Map<string | undefined, Row[]>()
  for (const row of rows) {
    const parent = parentKey(row)
    const key = parent !== undefined && keys.has(parent) ? parent : undefined
    levels.set(key, [...(levels.get(key) ?? []), row])
  }
  const from = (parent: string | undefined, above: boolean[]): { row: Row; nest: DataTableNest }[] =>
    order(levels.get(parent) ?? []).flatMap((row, index, level) => {
      const key = rowKey(row)
      const under = levels.get(key)?.length ?? 0
      const more = [...above, index < level.length - 1]
      const open = under > 0 && !shut.includes(key)
      return [{ row, nest: { depth: above.length, more, under, open } }, ...(open ? from(key, more) : [])]
    })
  return from(undefined, [])
}

/** The parts rows are shown in, each under its own heading. */
type DataTableGroup<Row> = {
  /** Which part a row is in. */
  of: (row: Row) => string
  heading: (key: string, rows: Row[]) => React.ReactNode
}

/** Rows that are in the same part, together. The parts are in the order their first rows are in. */
function groupRows<Row>(rows: Row[], of: (row: Row) => string): { key: string; rows: Row[] }[] {
  const parts = new Map<string, Row[]>()
  for (const row of rows) parts.set(of(row), [...(parts.get(of(row)) ?? []), row])
  return [...parts].map(([key, rows]) => ({ key, rows }))
}

/** The other way round when it's the sorted column, or that column's first way. */
function nextSort<Row>(column: DataTableColumn<Row>, sort: DataTableSort | undefined): DataTableSort {
  return sort?.column === column.id
    ? { column: column.id, descending: !sort.descending }
    : { column: column.id, descending: column.first === "descending" }
}

type DataTableProps<Row> = {
  columns: DataTableColumn<Row>[]
  rows: Row[]
  rowKey: (row: Row) => string
  /** What the table is of, for screen readers. */
  label: string
  /** Columns that are switched off, by id. */
  hidden?: string[]
  sort?: DataTableSort
  onSortChange?: (sort: DataTableSort) => void
  /** Keys of the ticked rows. With `onSelectedChange`, every row gets a checkbox. */
  selected?: string[]
  onSelectedChange?: (selected: string[]) => void
  /** Opens a row. The whole row answers, and the `opens` cell is its button. */
  onOpen?: (row: Row) => void
  /** The row that's open beside the table. */
  current?: string
  /** Rows that are part of others, from `nestRows`. They stay in the order they come in. */
  nest?: (row: Row) => DataTableNest | undefined
  /** Shows what's under a row, or folds it away. */
  onNestChange?: (row: Row, open: boolean) => void
  /**
   * Puts the rows under a heading for each part they're in. The parts come in
   * the order of the rows, which are only sorted inside each.
   */
  group?: DataTableGroup<Row>
  /** Shown in place of the rows when there are none. */
  empty?: React.ReactNode
  /** Keeps the header in view while the rows scroll in the table's own height. */
  sticky?: boolean
  /** The language of the words it sorts, such as "th". */
  locale?: string
  /** What the checkboxes are called. English when left out. */
  labels?: { all?: string; row?: (row: Row) => string; nest?: (row: Row) => string }
  className?: string
}

/** What a press in a row does, right now. */
type Does<Row> = {
  open: (row: Row) => void
  tick: (key: string, on: boolean) => void
  nest: (row: Row, open: boolean) => void
}

/** A row by itself: it's only drawn again when something about it changes. */
function DataTableRow<Row>({
  row,
  rowKey: key,
  columns,
  ticks,
  ticked,
  opens,
  current,
  under,
  nested,
  nests,
  tickLabel,
  nestLabel,
  does,
  ref,
}: {
  row: Row
  rowKey: string
  columns: DataTableColumn<Row>[]
  /** Whether it can be ticked, and is. */
  ticks: boolean
  ticked: boolean
  opens: boolean
  current: boolean
  /** What stays over the rows as they scroll: the header, or the name of its part as well. */
  under?: "header" | "part"
  nested?: DataTableNest
  /** Whether what's under it can be folded away. */
  nests: boolean
  tickLabel?: string
  nestLabel?: string
  does: React.RefObject<Does<Row> | null>
  ref?: React.Ref<HTMLTableRowElement>
}) {
  return (
    <TableRow
      ref={ref}
      data-state={ticked || current ? "selected" : undefined}
      aria-selected={ticks ? ticked : undefined}
      className={cn(
        "relative",
        opens && "cursor-pointer",
        under && (under === "part" ? "scroll-mt-18" : "scroll-mt-9"),
        // A row is gray while its menu is open, which this isn't.
        nested?.open && "not-hover:not-data-[state=selected]:has-aria-expanded:bg-transparent"
      )}
    >
      {ticks && (
        <TableCell>
          <Checkbox
            className="z-1"
            aria-label={tickLabel}
            checked={ticked}
            onCheckedChange={() => does.current?.tick(key, !ticked)}
          />
        </TableCell>
      )}
      {columns.map(({ id, cell, align, opens: button, className }) => {
        const inside =
          button && opens ? (
            // The button's own area is stretched over the row, so a
            // click anywhere opens it and the keyboard stops once.
            <button
              type="button"
              data-row={key}
              aria-current={current || undefined}
              onClick={() => does.current?.open(row)}
              className="block w-full min-w-0 text-left outline-none after:absolute after:inset-0 after:rounded-(--radius-row) focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
            >
              {cell(row)}
            </button>
          ) : (
            cell(row)
          )
        return (
          <TableCell key={id} className={cn(align === "end" && "text-right tabular-nums", className)}>
            {button && nested ? (
              <div className="flex items-center">
                <NestLines nest={nested} />
                {nested.under > 0 && nests ? (
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    aria-expanded={nested.open}
                    aria-label={nestLabel}
                    onClick={() => does.current?.nest(row, !nested.open)}
                    className="z-1 mr-1 -ml-1.5 text-icon pointer-coarse:after:absolute pointer-coarse:after:-inset-2"
                  >
                    <AltArrowDownIcon
                      className={cn("size-3.5 transition-[rotate] duration-(--press-dur) motion-reduce:transition-none", !nested.open && "-rotate-90")}
                    />
                  </Button>
                ) : (
                  <span className="w-5.5 shrink-0" />
                )}
                {inside}
              </div>
            ) : (
              inside
            )}
          </TableCell>
        )
      })}
    </TableRow>
  )
}

/**
 * A table to sort, tick and open rows in. It holds no state of its own: what
 * it's sorted by, what's ticked and what's hidden belong to the page, so they
 * can go in an address or be remembered.
 */
function DataTable<Row>({
  columns,
  rows,
  rowKey,
  label,
  hidden = [],
  sort,
  onSortChange,
  selected = [],
  onSelectedChange,
  onOpen,
  current,
  nest,
  onNestChange,
  group,
  empty,
  sticky,
  locale,
  labels,
  className,
}: DataTableProps<Row>) {
  // Said by hand, or every row would get new ones each time and be drawn again.
  const shown = React.useMemo(() => columns.filter(({ id }) => !hidden.includes(id)), [columns, hidden])
  const span = shown.length + (onSelectedChange ? 1 : 0)
  const inOrder = (some: Row[]) => (nest ? some : sortRows(some, columns, sort, locale))
  const parts = group && rows.length > 0 && groupRows(rows, group.of).map(({ key, rows }) => ({ key, rows: inOrder(rows) }))
  const keys = rows.map(rowKey)
  const ticked = keys.filter((key) => selected.includes(key))
  const all = ticked.length > 0 && ticked.length === keys.length

  // Going through the rows from outside, with keys or the panel's arrows, brings each one into view.
  const open = React.useRef<HTMLTableRowElement>(null)
  React.useEffect(() => {
    if (current !== undefined) open.current?.scrollIntoView({ block: "nearest" })
  }, [current])

  // What pressing something in a row does goes by how things are then. The rows
  // are given this instead of the functions themselves, so that opening one
  // draws that row again, and not all of them.
  const does = React.useRef<Does<Row>>(null)
  React.useLayoutEffect(() => {
    does.current = {
      open: (row) => onOpen?.(row),
      tick: (key, on) => onSelectedChange?.(on ? [...selected, key] : selected.filter((other) => other !== key)),
      nest: (row, open) => onNestChange?.(row, open),
    }
  })

  const line = (row: Row) => {
    const key = rowKey(row)
    const nested = nest?.(row)
    return (
      <DataTableRow
        key={key}
        rowKey={key}
        ref={key === current ? open : undefined}
        columns={shown}
        ticks={!!onSelectedChange}
        ticked={selected.includes(key)}
        opens={!!onOpen}
        current={key === current}
        under={sticky ? (parts ? "part" : "header") : undefined}
        nests={!!onNestChange}
        tickLabel={onSelectedChange && (labels?.row?.(row) ?? `Select ${key}`)}
        nestLabel={nested && (labels?.nest?.(row) ?? `Rows under ${key}`)}
        {...{ row, nested, does }}
      />
    )
  }

  return (
    <div
      data-slot="data-table"
      className={cn(
        "min-w-0",
        // The header is over what's in a row, whatever that's stacked on, and both stay in here.
        "*:data-[slot=table-container]:isolate",
        sticky && "min-h-0 *:data-[slot=table-container]:h-full *:data-[slot=table-container]:overflow-y-auto",
        // The header stays, and so does the name of the part that's under it.
        sticky && (parts ? "*:data-[slot=table-container]:[--fade-under:calc(var(--spacing)*18)]" : "*:data-[slot=table-container]:[--fade-under:calc(var(--spacing)*9+1px)]"),
        className
      )}
    >
      <Table aria-label={label}>
        <TableHeader
          className={cn(
            sticky &&
              "sticky top-0 z-20 shadow-[0_1px_0_var(--border)] [&_th]:bg-background in-data-[slot=card]:[&_th]:bg-card [&_tr]:border-0"
          )}
        >
          <TableRow className="hover:bg-transparent">
            {onSelectedChange && (
              <TableHead className="w-8">
                <Checkbox
                  aria-label={labels?.all ?? "Select all"}
                  checked={all || (ticked.length > 0 && "indeterminate")}
                  disabled={rows.length === 0}
                  onCheckedChange={() =>
                    onSelectedChange(
                      all
                        ? selected.filter((key) => !keys.includes(key))
                        : [...new Set([...selected, ...keys])]
                    )
                  }
                />
              </TableHead>
            )}
            {shown.map((column) => (
              <DataTableHead key={column.id} column={column} sort={sort} onSortChange={onSortChange} />
            ))}
          </TableRow>
        </TableHeader>
        {parts ? (
          parts.map(({ key, rows }) => (
            <TableBody key={key}>
              <TableRow className="border-0 hover:bg-transparent">
                <TableHead
                  scope="rowgroup"
                  colSpan={span}
                  className={cn("h-9 bg-muted text-foreground", sticky && "sticky top-9 z-2")}
                >
                  {group!.heading(key, rows)}
                </TableHead>
              </TableRow>
              {rows.map(line)}
            </TableBody>
          ))
        ) : (
          <TableBody>
            {inOrder(rows).map(line)}
            {rows.length === 0 && empty && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={span} className="py-10 whitespace-normal">
                  {empty}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        )}
      </Table>
    </div>
  )
}

/** How far each level is to the right of the one above, in px, and where the line down from an arrow is. */
const STEP = 24
const LINE = 6

/**
 * The lines that lead to a row from the one it's part of, and the room in
 * front of it. They reach from edge to edge of the nearest thing with a
 * position, which is the row, so those of one row carry on in the next.
 */
function NestLines({ nest: { depth, more, open }, step = STEP }: { nest: DataTableNest; /** Smaller where there's less room. */ step?: number }) {
  // Solid, as two of them can lie on each other.
  const line = "pointer-events-none absolute border-[color-mix(in_oklab,var(--border),black_18%)]"
  return (
    <>
      {more.slice(1).map((goesOn, index) => {
        const left = index * step + LINE
        const own = index === depth - 1
        return (
          <React.Fragment key={index}>
            {goesOn && <span aria-hidden className={cn(line, "top-0 -bottom-px border-l")} style={{ marginLeft: left }} />}
            {own && (
              <span
                aria-hidden
                className={cn(line, "top-0 bottom-1/2 rounded-bl-md border-b border-l")}
                style={{ marginLeft: left, width: step - LINE - 6 }}
              />
            )}
          </React.Fragment>
        )
      })}
      {open && (
        <span aria-hidden className={cn(line, "top-[calc(50%+0.625rem)] -bottom-px border-l")} style={{ marginLeft: depth * step + LINE }} />
      )}
      <span aria-hidden className="shrink-0" style={{ width: depth * step }} />
    </>
  )
}

/** A heading that sorts when it's pressed. The arrow says which way it goes now. */
function DataTableHead<Row>({
  column,
  sort,
  onSortChange,
}: {
  column: DataTableColumn<Row>
  sort?: DataTableSort
  onSortChange?: (sort: DataTableSort) => void
}) {
  const { header, align, className } = column
  const on = sort?.column === column.id
  const sorts = !!column.sort && !!onSortChange
  const next = nextSort(column, sort)
  // Before it's sorted, the arrow that comes up under the pointer is where a press would take it.
  const Arrow = (on ? sort.descending : next.descending) ? ArrowDownIcon : ArrowUpIcon

  return (
    <TableHead
      aria-sort={on ? (sort.descending ? "descending" : "ascending") : undefined}
      // The column's width and place are the heading's too, but not what makes its
      // cells tall: what sticks under the header counts on it being 36px.
      className={cn(align === "end" && "text-right", className, "py-0 align-middle whitespace-nowrap")}
    >
      {sorts ? (
        <button
          type="button"
          onClick={() => onSortChange(next)}
          className={cn(
            "group/sort -mx-2 inline-flex h-7 items-center gap-1 rounded-(--radius-row) px-2 align-middle transition-colors duration-(--press-dur) hover:bg-control-hover hover:text-foreground pointer-coarse:h-9",
            align === "end" && "flex-row-reverse",
            on && "bg-muted text-foreground"
          )}
        >
          {header}
          <Arrow
            aria-hidden
            className={cn(
              "size-3.5 transition-opacity duration-(--press-dur)",
              on ? "text-foreground" : "text-icon opacity-0 group-hover/sort:opacity-100 group-focus-visible/sort:opacity-100"
            )}
          />
        </button>
      ) : (
        header
      )}
    </TableHead>
  )
}

/** Which columns to show, each with a switch, and a way back to how it was. */
function DataTableColumns<Row>({
  columns,
  hidden,
  onHiddenChange,
  reset,
  label = "Columns",
  resetLabel = "Reset columns",
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "children" | "hidden"> & {
  columns: DataTableColumn<Row>[]
  hidden: string[]
  onHiddenChange: (hidden: string[]) => void
  /** The columns hidden to start with. With it there's a button that goes back to them. */
  reset?: string[]
  label?: string
  resetLabel?: string
}) {
  const id = React.useId()
  const changed = reset && (reset.length !== hidden.length || reset.some((column) => !hidden.includes(column)))

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className={className} {...props}>
          <SliderVerticalMinimalisticIcon data-icon="inline-start" className="text-icon" />
          <span>{label}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-60 gap-0 p-1.5" aria-labelledby={`${id}-title`}>
        <PopoverTitle id={`${id}-title`} className="px-2 pt-1 pb-1.5 text-xs text-muted-foreground">
          {label}
        </PopoverTitle>
        {columns
          .filter(({ fixed }) => !fixed)
          .map(({ id: column, header, icon }) => (
            <label
              key={column}
              htmlFor={`${id}-${column}`}
              className="flex min-h-8.5 items-center gap-2 rounded-(--radius-item) px-2 hover:bg-control-hover pointer-coarse:min-h-11 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon"
            >
              {icon}
              <span className="min-w-0 flex-1 truncate">{header}</span>
              <Switch
                id={`${id}-${column}`}
                size="sm"
                checked={!hidden.includes(column)}
                onCheckedChange={(on) =>
                  onHiddenChange(on ? hidden.filter((other) => other !== column) : [...hidden, column])
                }
              />
            </label>
          ))}
        {reset && (
          <Button
            variant="ghost"
            size="sm"
            disabled={!changed}
            onClick={() => onHiddenChange(reset)}
            className="mt-1 justify-start px-2 font-normal"
          >
            {resetLabel}
          </Button>
        )}
      </PopoverContent>
    </Popover>
  )
}

/** Takes the toolbar's place while rows are ticked: how many, and what can be done with them. */
function DataTableSelection({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="data-table-selection"
      role="group"
      className={cn(
        "flex min-h-8 w-full animate-in flex-wrap items-center gap-1.5 text-sm duration-150 fade-in-0 motion-reduce:animate-none",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * The pages to name: the first, the last and the ones around where it is, with
 * null for the ones left out. There are always as many, so the arrows stay put.
 */
function pagesAround(page: number, count: number): (number | null)[] {
  if (count <= 7) return Array.from({ length: count }, (_, index) => index + 1)
  const middle = Math.min(Math.max(page, 4), count - 3)
  return [
    1,
    middle === 4 ? 2 : null,
    middle - 1,
    middle,
    middle + 1,
    middle === count - 3 ? count - 1 : null,
    count,
  ]
}

/** The way through a table too long to show at once. In a narrow footer the numbers make room: "2 / 8". */
function DataTablePages({
  page,
  pageCount,
  onPageChange,
  labels,
  className,
  ...props
}: Omit<React.ComponentProps<"nav">, "children"> & {
  /** The page that's open, from 1. */
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  /** What the buttons are called. English when left out. */
  labels?: { pages?: string; previous?: string; next?: string; page?: (page: number) => string }
}) {
  const nameOf = labels?.page ?? ((number: number) => `Page ${number}`)

  /** At either end the arrow stays, so the keyboard doesn't lose its place. */
  const arrow = (to: number, name: string, icon: React.ReactNode) => {
    const off = to < 1 || to > pageCount
    return (
      <Button
        variant="ghost"
        size="icon-sm"
        aria-disabled={off || undefined}
        onClick={() => !off && onPageChange(to)}
        className={cn("text-icon", off && "cursor-default text-faint-foreground hover:bg-transparent hover:text-faint-foreground")}
      >
        {icon}
        <span className="sr-only">{name}</span>
      </Button>
    )
  }

  return (
    <nav
      data-slot="data-table-pages"
      aria-label={labels?.pages ?? "Pages"}
      className={cn("flex shrink-0 items-center gap-0.5", className)}
      {...props}
    >
      {arrow(page - 1, labels?.previous ?? "Previous page", <AltArrowLeftIcon />)}
      <ol className="flex items-center gap-0.5 @max-lg/footer:hidden">
        {pagesAround(page, pageCount).map((number, index) => (
          <li key={number ?? `gap-${index}`}>
            {number === null ? (
              <span aria-hidden className="grid size-8 place-items-center pointer-coarse:size-10">
                …
              </span>
            ) : (
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={nameOf(number)}
                aria-current={number === page ? "page" : undefined}
                onClick={() => onPageChange(number)}
                className={cn(
                  "text-xs tabular-nums",
                  number === page ? "bg-muted text-foreground" : "font-normal text-muted-foreground"
                )}
              >
                {number}
              </Button>
            )}
          </li>
        ))}
      </ol>
      <span className="hidden px-1 @max-lg/footer:inline">
        {page} / {pageCount}
      </span>
      {arrow(page + 1, labels?.next ?? "Next page", <AltArrowRightIcon />)}
    </nav>
  )
}

/** Under the table: what's shown on the left, anything else on the right. */
function DataTableFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="data-table-footer"
      className={cn(
        "@container/footer flex min-h-11 items-center justify-between gap-3 border-t text-xs text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

export {
  DataTable,
  DataTableColumns,
  DataTableFooter,
  DataTablePages,
  DataTableSelection,
  groupRows,
  NestLines,
  nestRows,
  sortRows,
  type DataTableColumn,
  type DataTableGroup,
  type DataTableNest,
  type DataTableSort,
}
