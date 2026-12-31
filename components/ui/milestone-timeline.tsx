"use client"

import * as React from "react"
import { cn } from "cn"
import { CheckIcon, CloseIcon } from "@solar-icons/react/linear"

import { useScrollFocus } from "@/hooks/use-scroll-focus"

type Orientation = "vertical" | "horizontal"
type Align = "start" | "split" | "alternate"
type MilestoneStatus = "complete" | "current" | "upcoming" | "error"

const statusLabels: Record<MilestoneStatus, string> = {
  complete: "Completed",
  current: "In progress",
  upcoming: "Not started",
  error: "Failed",
}

type Layout = { list: string; item: string; time: string; body: string; line: string; fill: string }

// Every layout is the vertical one with the dates over the titles until the
// timeline itself (not the window) has room for more, so a phone and a narrow
// card get a list that reads from top to bottom. In a row the milestones share
// three grid rows (subgrid), so their markers and titles stay level.
const row = {
  list: "@lg/milestones:grid @lg/milestones:auto-cols-[minmax(--spacing(36),1fr)] @lg/milestones:grid-flow-col @lg/milestones:grid-rows-[auto_auto_1fr]",
  item: "@lg/milestones:row-span-3 @lg/milestones:grid-cols-[minmax(0,1fr)] @lg/milestones:grid-rows-subgrid",
  line: "@lg/milestones:mx-(--milestone-gap) @lg/milestones:my-0 @lg/milestones:h-0.5 @lg/milestones:w-auto @lg/milestones:origin-left @lg/milestones:rtl:origin-right",
  fill: "@lg/milestones:origin-left @lg/milestones:scale-x-(--milestone-fill) @lg/milestones:scale-y-100 @lg/milestones:rtl:origin-right",
  time: "@lg/milestones:ps-0 @lg/milestones:pe-5",
  body: "@lg/milestones:ps-0 @lg/milestones:pe-5 @lg/milestones:pb-0",
}

const layouts: Record<Orientation, Record<Align, Layout>> = {
  vertical: {
    start: { list: "", item: "", time: "", body: "", line: "", fill: "" },
    split: {
      list: "",
      item: "@md/milestones:grid-cols-[var(--milestone-time,--spacing(24))_var(--milestone-marker)_minmax(0,1fr)] @md/milestones:grid-rows-[auto] @md/milestones:[grid-template-areas:'time_rail_body']",
      time: "@md/milestones:ps-0 @md/milestones:pe-3 @md/milestones:text-end",
      body: "@md/milestones:pt-(--milestone-lift)",
      line: "",
      fill: "",
    },
    alternate: {
      list: "",
      item: "@xl/milestones:grid-cols-[minmax(0,1fr)_var(--milestone-marker)_minmax(0,1fr)] @xl/milestones:grid-rows-[auto] @xl/milestones:odd:[grid-template-areas:'time_rail_body'] @xl/milestones:even:[grid-template-areas:'body_rail_time']",
      time: "@xl/milestones:group-odd/milestone:ps-0 @xl/milestones:group-odd/milestone:pe-3 @xl/milestones:group-odd/milestone:text-end",
      body: "@xl/milestones:pt-(--milestone-lift) @xl/milestones:group-even/milestone:ps-0 @xl/milestones:group-even/milestone:pe-3 @xl/milestones:group-even/milestone:text-end",
      line: "",
      fill: "",
    },
  },
  horizontal: {
    start: {
      ...row,
      item: cn(row.item, "@lg/milestones:[grid-template-areas:'rail'_'time'_'body']"),
      time: cn(row.time, "@lg/milestones:pt-3"),
      body: cn(row.body, "@lg/milestones:group-not-has-data-[slot=milestone-time]/milestone:pt-3"),
    },
    split: {
      ...row,
      item: cn(row.item, "@lg/milestones:[grid-template-areas:'time'_'rail'_'body']"),
      time: cn(row.time, "@lg/milestones:self-end @lg/milestones:pt-0 @lg/milestones:pb-3"),
      body: cn(row.body, "@lg/milestones:pt-3"),
    },
    alternate: {
      ...row,
      item: cn(
        row.item,
        "@lg/milestones:odd:[grid-template-areas:'time'_'rail'_'body'] @lg/milestones:even:[grid-template-areas:'body'_'rail'_'time']"
      ),
      time: cn(
        row.time,
        "@lg/milestones:pt-3 @lg/milestones:group-odd/milestone:self-end @lg/milestones:group-odd/milestone:pt-0 @lg/milestones:group-odd/milestone:pb-3"
      ),
      body: cn(
        row.body,
        "@lg/milestones:pt-3 @lg/milestones:group-even/milestone:self-end @lg/milestones:group-even/milestone:pt-0 @lg/milestones:group-even/milestone:pb-3"
      ),
    },
  },
}

const MilestoneContext = React.createContext<{
  layout: Layout
  size: "default" | "sm"
  labels: Record<MilestoneStatus, string>
}>({ layout: layouts.vertical.start, size: "default", labels: statusLabels })

function MilestoneTimeline({
  orientation = "vertical",
  align = "start",
  size = "default",
  labels,
  className,
  ...props
}: React.ComponentProps<"ol"> & {
  orientation?: Orientation
  align?: Align
  size?: "default" | "sm"
  /** The words a screen reader hears for each status. */
  labels?: Partial<Record<MilestoneStatus, string>>
}) {
  // A row with more milestones than fit scrolls; the keyboard can reach it then.
  const container = useScrollFocus<HTMLDivElement>()
  const layout = layouts[orientation][align]
  const context = React.useMemo(
    () => ({ layout, size, labels: { ...statusLabels, ...labels } }),
    [layout, size, labels]
  )

  return (
    <MilestoneContext value={context}>
      {/* It measures itself for the layouts above, so the class goes here. The
          padding leaves room for the ring around the current marker. */}
      <div
        ref={container}
        data-slot="milestone-timeline-container"
        className={cn(
          "@container/milestones -m-1 box-content w-full min-w-0 overflow-x-auto rounded-sm p-1 fade-edges [--focus-outline-offset:-2px] [--milestone-lift:calc((var(--milestone-marker)---spacing(5))/2)]",
          size === "sm"
            ? "[--milestone-gap:0px] [--milestone-marker:--spacing(5)] [--milestone-space:--spacing(3.5)]"
            : "[--milestone-gap:--spacing(1.5)] [--milestone-marker:--spacing(7)] [--milestone-space:--spacing(7)]",
          className
        )}
      >
        <ol
          data-slot="milestone-timeline"
          data-orientation={orientation}
          data-align={align}
          data-size={size}
          className={cn("flex flex-col text-sm", layout.list)}
          {...props}
        />
      </div>
    </MilestoneContext>
  )
}

/**
 * True for a milestone that is still below the edge of the window, so it can
 * come in when it's scrolled to. Without scripts nothing waits.
 */
function useWaiting() {
  const ref = React.useRef<HTMLSpanElement>(null)
  const [waiting, setWaiting] = React.useState(false)

  React.useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      setWaiting(!entry.isIntersecting)
      if (entry.isIntersecting) observer.disconnect()
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return [ref, waiting] as const
}

const markerLooks = {
  none: "text-muted-foreground",
  complete: "text-link",
  current: "bg-primary text-primary-foreground ring-4 ring-primary/12",
  upcoming: "text-faint-foreground inset-ring inset-ring-input",
  error: "bg-destructive/10 text-destructive",
}

const dotLooks = {
  none: "bg-faint-foreground",
  complete: "bg-primary",
  current: "bg-primary ring-4 ring-primary/12",
  upcoming: "bg-card inset-ring-[1.5px] inset-ring-input",
  error: "bg-destructive",
}

const glyphs = {
  none: null,
  complete: <CheckIcon />,
  current: <span className="size-2 rounded-full bg-current" />,
  upcoming: null,
  error: <CloseIcon />,
}

// Arc's timeline: a marker pops in and its line draws itself toward the next
// one, once, when they scroll into view. When a milestone is reached, the
// accent runs along its line.
function Milestone({
  status,
  icon,
  time,
  dateTime,
  progress = 0,
  className,
  children,
  ...props
}: React.ComponentProps<"li"> & {
  /** Without one it's a plain event: a gray dot. */
  status?: MilestoneStatus
  /** Instead of the status's own mark. A small timeline has only dots. */
  icon?: React.ReactNode
  time?: React.ReactNode
  /** The date for machines, such as "2026-09-22". */
  dateTime?: string
  /** How much of the way to the next milestone is done, 0 to 1, while this one is current. */
  progress?: number
}) {
  const { layout, size, labels } = React.use(MilestoneContext)
  const [rail, waiting] = useWaiting()
  const look = status ?? "none"
  const Time = dateTime ? "time" : "span"
  const dot = size === "sm" || (look === "none" && !icon)
  const fill =
    status === "complete" ? 1 : status === "current" ? Math.min(Math.max(progress, 0), 1) : 0

  return (
    <li
      data-slot="milestone"
      data-status={status}
      data-waiting={waiting || undefined}
      aria-current={status === "current" ? "step" : undefined}
      className={cn(
        "group/milestone relative grid grid-cols-[var(--milestone-marker)_minmax(0,1fr)] grid-rows-[auto_1fr] [grid-template-areas:'rail_time'_'rail_body']",
        layout.item,
        className
      )}
      {...props}
    >
      <span
        ref={rail}
        data-slot="milestone-rail"
        aria-hidden="true"
        className={cn(
          "flex flex-col items-center [grid-area:rail]",
          layout.line && "@lg/milestones:flex-row"
        )}
      >
        <span
          data-slot="milestone-marker"
          className={cn(
            "grid size-(--milestone-marker) shrink-0 animate-in place-items-center rounded-full transition-[background-color,box-shadow,color] duration-fast ease-smooth-out zoom-in-75 fade-in-0 group-data-waiting/milestone:motion-safe:animate-none group-data-waiting/milestone:motion-safe:opacity-0 motion-reduce:animate-none motion-reduce:transition-none *:data-[slot=avatar]:size-full [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
            !dot && markerLooks[look],
            !dot && icon && look === "none" && "inset-ring inset-ring-border",
            !dot && icon && look === "complete" && "bg-primary/10"
          )}
        >
          {dot ? (
            <span
              className={cn(
                "size-2.5 rounded-full transition-[background-color,box-shadow] duration-fast ease-smooth-out motion-reduce:transition-none",
                dotLooks[look]
              )}
            />
          ) : (
            // A new key lets the next mark come in when the status changes.
            <span
              key={icon ? "icon" : look}
              className="grid animate-in place-items-center zoom-in-50 fade-in-0 animation-duration-fast ease-smooth-out motion-reduce:animate-none *:data-[slot=avatar]:size-(--milestone-marker)"
            >
              {icon ?? glyphs[look]}
            </span>
          )}
        </span>
        <span
          data-slot="milestone-line"
          className={cn(
            "my-(--milestone-gap) w-0.5 flex-1 origin-top animate-in overflow-hidden rounded-full bg-border zoom-in-0 animation-duration-slow ease-smooth-out group-last/milestone:hidden group-data-waiting/milestone:motion-safe:animate-none group-data-waiting/milestone:motion-safe:opacity-0 motion-reduce:animate-none",
            layout.line
          )}
        >
          <span
            style={{ "--milestone-fill": fill } as React.CSSProperties}
            className={cn(
              "block size-full origin-top scale-y-(--milestone-fill) rounded-full bg-primary transition-[scale] duration-slow ease-smooth-out motion-reduce:transition-none",
              layout.fill
            )}
          />
        </span>
      </span>
      {time && (
        <Time
          data-slot="milestone-time"
          dateTime={dateTime}
          className={cn(
            "ps-3 pt-(--milestone-lift) text-xs/5 text-muted-foreground tabular-nums [grid-area:time]",
            layout.time
          )}
        >
          {time}
        </Time>
      )}
      <div
        data-slot="milestone-body"
        className={cn(
          "min-w-0 ps-3 pb-(--milestone-space) [grid-area:body] group-last/milestone:pb-0",
          !time && "pt-(--milestone-lift)",
          layout.body
        )}
      >
        {status && <span className="sr-only">{labels[status]}: </span>}
        {children}
      </div>
    </li>
  )
}

function MilestoneTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="milestone-title"
      className={cn(
        "text-sm/5 font-medium break-words transition-colors duration-fast group-data-[status=upcoming]/milestone:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function MilestoneDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="milestone-description"
      className={cn("mt-0.5 text-sm/relaxed break-words text-muted-foreground", className)}
      {...props}
    />
  )
}

export { MilestoneTimeline, Milestone, MilestoneTitle, MilestoneDescription }
