"use client"

import * as React from "react"
import { cn } from "cn"
import { AltArrowDownIcon, CloseIcon, PanelRightIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Sheet, SheetClose, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { useIsMobile } from "@/hooks/use-mobile"
import { useScrollFocus } from "@/hooks/use-scroll-focus"
import { pressedLetter } from "@/lib/keys"
import { setRefs } from "@/lib/refs"

// Widths are in px, so they can be compared with the room there is.
const SIDE_PANEL_WIDTH = 344
const SIDE_PANEL_MIN_WIDTH = 300
const SIDE_PANEL_MAX_WIDTH = 560
const SIDE_PANEL_PAGE_MIN_WIDTH = 560
// Beside an inset page: the gray on both sides of the panel, 8px each.
const SIDE_PANEL_GUTTERS = 16
const SIDE_PANEL_STEP = 16
const SIDE_PANEL_BIG_STEP = 64
const SIDE_PANEL_KEYBOARD_SHORTCUT = "i"

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/**
 * The same words as the Sidebar's, for the same look on both sides of the page:
 * "sidebar" keeps to the edge with a line between, "inset" is a card on the gray.
 */
type SidePanelVariant = "sidebar" | "inset"

type SidePanelContextProps = {
  /** Whether it shows now: beside the page, or over it. */
  open: boolean
  setOpen: (open: boolean) => void
  toggleSidePanel: () => void
  /** Whether there's room for it beside the page. Without, it opens over it. */
  docked: boolean
}

type SidePanelInsideProps = SidePanelContextProps & {
  id: string
  isMobile: boolean
  width: number
  setWidth: (width: number) => void
  defaultWidth: number
  minWidth: number
  /** The widest it can be right now. */
  maxWidth: number
  pageMinWidth: number
  /** The widest it can be with all the room in the world. */
  mostWidth: number
  setSpace: (space: number) => void
  /** What it holds is in the sheet, or was the last time it showed. */
  moved: boolean
  returnFocus: () => void
  panelRef: React.RefObject<HTMLElement | null>
  triggerRef: React.RefObject<HTMLButtonElement | null>
}

const SidePanelContext = React.createContext<SidePanelInsideProps | null>(null)

function useSidePanelInside() {
  const context = React.useContext(SidePanelContext)
  if (!context) {
    throw new Error("useSidePanel must be used within a SidePanelProvider.")
  }

  return context
}

function useSidePanel(): SidePanelContextProps {
  const { open, setOpen, toggleSidePanel, docked } = useSidePanelInside()
  return { open, setOpen, toggleSidePanel, docked }
}

/**
 * Goes around the page and its panel, and adds no element of its own: the page
 * has to stay next to the sidebar, and the panel next to the page.
 */
function SidePanelProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  sheetOpen: sheetOpenProp,
  onSheetOpenChange,
  defaultWidth = SIDE_PANEL_WIDTH,
  width: widthProp,
  onWidthChange,
  minWidth = SIDE_PANEL_MIN_WIDTH,
  maxWidth = SIDE_PANEL_MAX_WIDTH,
  pageMinWidth = SIDE_PANEL_PAGE_MIN_WIDTH,
  keyboardShortcut = true,
  children,
}: {
  /** Whether it's open beside the page. Opening it over the page doesn't change this. */
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /**
   * Whether it's open over the page, which starts closed and looks after
   * itself. Control it for a panel that shows what's picked from the page:
   * then there's one answer for both.
   */
  sheetOpen?: boolean
  onSheetOpenChange?: (open: boolean) => void
  defaultWidth?: number
  width?: number
  onWidthChange?: (width: number) => void
  minWidth?: number
  maxWidth?: number
  /** The least the page keeps. With less than this beside the panel, the panel opens over it. */
  pageMinWidth?: number
  /** Ctrl+I (⌘I on a Mac) toggles the panel. */
  keyboardShortcut?: boolean
  children: React.ReactNode
}) {
  const id = React.useId()
  const isMobile = useIsMobile()
  const panelRef = React.useRef<HTMLElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const openedFrom = React.useRef<Element | null>(null)

  const [_open, _setOpen] = React.useState(defaultOpen)
  const [_width, _setWidth] = React.useState(defaultWidth)
  // The widest it could be with the page at its narrowest, once that's measured.
  const [space, setSpace] = React.useState(Infinity)
  const docked = !isMobile && space >= minWidth

  // Over the page it's open for a moment, which isn't worth remembering.
  const [_sheetOpen, _setSheetOpen] = React.useState(false)
  // What it holds moves to the sheet the first time that opens, and back once
  // there's room beside the page.
  const [moved, setMoved] = React.useState(false)
  const [wasDocked, setWasDocked] = React.useState(docked)
  if (docked !== wasDocked) {
    setWasDocked(docked)
    _setSheetOpen(false)
    setMoved(false)
  }

  const sheetOpen = !docked && (sheetOpenProp ?? _sheetOpen)
  if (sheetOpen && !moved) setMoved(true)

  const open = docked ? (openProp ?? _open) : sheetOpen
  const widest = docked ? Math.min(maxWidth, space) : maxWidth
  const width = clamp(widthProp ?? _width, minWidth, widest)

  /** To what opened it, or to the toggle when that's gone. */
  function returnFocus() {
    const from = openedFrom.current
    const back = from instanceof HTMLElement && from.isConnected && from !== document.body
    ;(back ? from : triggerRef.current)?.focus({ preventScroll: true })
  }

  function setOpen(next: boolean) {
    if (next) {
      openedFrom.current = document.activeElement
    } else if (panelRef.current?.contains(document.activeElement)) {
      // The panel takes the focus with it when it goes.
      returnFocus()
    }

    if (docked) {
      if (openProp === undefined) _setOpen(next)
      onOpenChange?.(next)
    } else {
      if (sheetOpenProp === undefined) _setSheetOpen(next)
      onSheetOpenChange?.(next)
    }
  }

  function setWidth(next: number) {
    const fitting = Math.round(clamp(next, minWidth, widest))
    if (widthProp === undefined) _setWidth(fitting)
    onWidthChange?.(fitting)
  }

  const toggleSidePanel = () => setOpen(!open)

  const onKeyDown = React.useEffectEvent((event: KeyboardEvent) => {
    if (
      pressedLetter(event) === SIDE_PANEL_KEYBOARD_SHORTCUT &&
      (event.metaKey || event.ctrlKey) &&
      !event.shiftKey &&
      !event.altKey &&
      !event.defaultPrevented
    ) {
      event.preventDefault()
      toggleSidePanel()
    }
  })

  React.useEffect(() => {
    if (!keyboardShortcut) {
      return
    }

    const listen = (event: KeyboardEvent) => onKeyDown(event)
    window.addEventListener("keydown", listen)
    return () => window.removeEventListener("keydown", listen)
  }, [keyboardShortcut])

  return (
    <SidePanelContext.Provider
      value={{
        id,
        isMobile,
        open,
        setOpen,
        toggleSidePanel,
        docked,
        width,
        setWidth,
        defaultWidth,
        minWidth,
        maxWidth: widest,
        pageMinWidth,
        mostWidth: maxWidth,
        setSpace,
        moved,
        returnFocus,
        panelRef,
        triggerRef,
      }}
    >
      {children}
    </SidePanelContext.Provider>
  )
}

function SidePanelTrigger({
  label = "Toggle side panel",
  className,
  onClick,
  ref,
  ...props
}: React.ComponentProps<typeof Button> & {
  /** What it's called. It can say what a press will do: "Open details". */
  label?: string
}) {
  const { id, open, toggleSidePanel, triggerRef } = useSidePanelInside()

  return (
    <Button
      ref={setRefs(triggerRef, ref)}
      data-slot="side-panel-trigger"
      data-sound={open ? "close" : "open"}
      variant="ghost"
      size="icon-sm"
      aria-expanded={open}
      aria-controls={open ? id : undefined}
      className={cn(
        "text-icon hover:text-foreground aria-expanded:bg-info aria-expanded:text-info-foreground aria-expanded:hover:text-info-foreground",
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        toggleSidePanel()
      }}
      {...props}
    >
      <PanelRightIcon />
      <span className="sr-only">{label}</span>
    </Button>
  )
}

/**
 * Comes right after the page, which makes room for it. Without the room it's a
 * sheet over the page, from the bottom on a phone.
 */
function SidePanel({
  variant = "sidebar",
  label,
  closeLabel = "Close",
  resizeLabel = "Resize panel",
  className,
  children,
}: {
  /** The same as the `Sidebar` on the other side has. */
  variant?: SidePanelVariant
  /** What it holds, for screen readers. */
  label: string
  closeLabel?: string
  resizeLabel?: string
  className?: string
  children: React.ReactNode
}) {
  const {
    id,
    isMobile,
    open,
    setOpen,
    docked,
    width,
    pageMinWidth,
    mostWidth,
    setSpace,
    moved,
    returnFocus,
    panelRef,
  } = useSidePanelInside()
  const gapRef = React.useRef<HTMLDivElement>(null)
  const [resizing, setResizing] = React.useState(false)
  const [moves, setMoves] = React.useState(false)
  const beside = docked && open
  const inset = variant === "inset"
  const gutters = inset ? SIDE_PANEL_GUTTERS : 0

  React.useLayoutEffect(() => {
    const gap = gapRef.current
    const page = gap?.previousElementSibling
    if (!gap || !(page instanceof HTMLElement)) {
      return
    }

    // The page and the panel trade width while it opens; together they only
    // change with the window or the sidebar on the other side. More room than
    // the panel can take makes no difference to it.
    const measure = () =>
      setSpace(Math.min(gap.offsetLeft + gap.offsetWidth - page.offsetLeft - pageMinWidth - gutters, mostWidth))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(page)
    return () => observer.disconnect()
  }, [gutters, mostWidth, pageMinWidth, setSpace])

  // Not on the first paint: finding out there's no room isn't closing.
  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setMoves(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  const size = { "--side-panel-width": `${width}px` } as React.CSSProperties

  return (
    <>
      {/* It starts at the page's edge and uncovers the panel as it grows. The
          panel never moves on its own, so the two keep their distance the whole
          way. Beside an inset page it starts over the page's own margin. */}
      <div
        ref={gapRef}
        data-slot="side-panel-gap"
        data-state={beside ? "open" : "closed"}
        data-resizing={resizing || undefined}
        style={size}
        className={cn(
          "relative shrink-0 overflow-x-clip [--side-panel-duration:var(--panel-close-dur)] max-md:hidden data-[state=closed]:invisible data-[state=open]:[--side-panel-duration:var(--panel-open-dur)]",
          inset
            ? "-ml-2 w-2 data-[state=open]:w-[calc(var(--side-panel-width)+--spacing(4))]"
            : "w-0 data-[state=open]:w-(--side-panel-width)",
          moves &&
            "transition-[width,visibility] duration-(--side-panel-duration) ease-(--panel-ease) data-resizing:transition-none motion-reduce:transition-none"
        )}
      >
        <div
          className={cn(
            "absolute w-(--side-panel-width)",
            inset ? "inset-y-2 left-2" : "inset-y-0 left-0"
          )}
        >
          <aside
            ref={panelRef}
            id={docked ? id : undefined}
            aria-label={label}
            inert={!beside}
            tabIndex={-1}
            data-slot="side-panel"
            data-variant={variant}
            data-docked="true"
            onKeyDown={(event) => {
              if (event.key !== "Escape" || event.defaultPrevented) return
              event.preventDefault()
              setOpen(false)
            }}
            // On a page that scrolls as a whole it stays in the window.
            className={cn(
              "group/side-panel sticky flex h-full flex-col bg-background text-sm outline-none data-[variant=inset]:[--background:var(--card)]",
              inset
                ? "top-2 max-h-[calc(100svh-(--spacing(4)))] rounded-xl shadow-sm"
                : "top-0 max-h-svh border-l",
              className
            )}
          >
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[inherit]">
              {/* Still here while it closes for want of room, and until it's opened over the page. */}
              {(docked || !moved) && children}
            </div>
            <SidePanelHandle
              variant={variant}
              label={resizeLabel}
              gapRef={gapRef}
              onResizing={setResizing}
            />
          </aside>
        </div>
      </div>

      {!docked && (
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent
            id={id}
            side={isMobile ? "bottom" : "right"}
            showCloseButton={false}
            aria-describedby={undefined}
            data-variant={variant}
            data-docked="false"
            style={size}
            // The panel itself, which reads out its name; not the first button in it.
            onOpenAutoFocus={(event) => {
              event.preventDefault()
              ;(event.currentTarget as HTMLElement).focus({ preventScroll: true })
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault()
              // Something in it may have moved the focus on purpose.
              const lost = !document.activeElement || document.activeElement === document.body
              if (lost) returnFocus()
            }}
            className={cn(
              "group/side-panel gap-0 overflow-hidden bg-background outline-none data-[variant=inset]:[--background:var(--card)] data-[side=bottom]:h-[calc(100dvh-3.5rem)] data-[side=right]:inset-y-2 data-[side=right]:right-2 data-[side=right]:h-auto data-[side=right]:w-(--side-panel-width) data-[side=right]:max-w-[calc(100%-(--spacing(4)))] data-[side=right]:rounded-xl data-[side=right]:sm:max-w-[calc(100%-(--spacing(4)))]",
              className
            )}
          >
            <SheetTitle className="sr-only">{label}</SheetTitle>
            {/* As tall as the panel's header, which it sits at the end of. The icon is as far in as what's under it. */}
            <div className="absolute top-0 right-2 z-1 flex h-14 items-center md:right-3">
              <SheetClose asChild>
                <Button variant="ghost" size="icon-sm" className="text-icon hover:text-foreground">
                  <CloseIcon />
                  <span className="sr-only">{closeLabel}</span>
                </Button>
              </SheetClose>
            </div>
            {children}
          </SheetContent>
        </Sheet>
      )}
    </>
  )
}

/** The line or the gap itself: drag it, or focus it and use the arrow keys. */
function SidePanelHandle({
  variant,
  label,
  gapRef,
  onResizing,
}: {
  variant: SidePanelVariant
  label: string
  gapRef: React.RefObject<HTMLDivElement | null>
  onResizing: (resizing: boolean) => void
}) {
  const { id, open, setOpen, width, setWidth, defaultWidth, minWidth, maxWidth } =
    useSidePanelInside()
  const drag = React.useRef<{ from: number; width: number; pulled: number } | null>(null)

  /** Straight to the style, so what's in the panel doesn't render on every move. */
  const draw = (next: number) =>
    gapRef.current?.style.setProperty("--side-panel-width", `${clamp(next, minWidth, maxWidth)}px`)

  function finish(keep: boolean) {
    const { current } = drag
    if (!current) return
    drag.current = null
    onResizing(false)

    // Pushed most of the way out, it was meant to go.
    const away = keep && current.pulled < minWidth / 2
    if (keep && !away) setWidth(current.pulled)
    else draw(current.width)
    if (away) setOpen(false)
  }

  return (
    <div
      role="separator"
      tabIndex={0}
      aria-orientation="vertical"
      aria-label={label}
      aria-controls={open ? id : undefined}
      aria-valuemin={minWidth}
      aria-valuemax={maxWidth}
      aria-valuenow={width}
      data-slot="side-panel-handle"
      onPointerDown={(event) => {
        if (event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = { from: event.clientX, width, pulled: width }
        onResizing(true)
      }}
      onPointerMove={(event) => {
        const { current } = drag
        if (!current) return
        current.pulled = current.width + current.from - event.clientX
        draw(current.pulled)
      }}
      onPointerUp={() => finish(true)}
      onPointerCancel={() => finish(false)}
      onDoubleClick={() => setWidth(defaultWidth)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && drag.current) {
          event.preventDefault()
          finish(false)
          return
        }
        const step = event.shiftKey ? SIDE_PANEL_BIG_STEP : SIDE_PANEL_STEP
        const next = {
          ArrowLeft: width + step,
          ArrowRight: width - step,
          Home: minWidth,
          End: maxWidth,
        }[event.key]
        if (next === undefined) return
        event.preventDefault()
        setWidth(next)
      }}
      className={cn(
        "group/handle absolute flex w-2 cursor-col-resize touch-none items-center select-none [--focus-outline:transparent]",
        variant === "inset"
          ? "inset-y-4 -left-2 justify-center before:absolute before:inset-y-0 before:-right-1 before:-left-0.5"
          : // From the line inwards: the page may have a scroll bar on the other side.
            "inset-y-0 -left-px z-1"
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative bg-input opacity-0 transition-[opacity,background-color,height] duration-(--press-dur) group-hover/handle:opacity-100 group-focus-visible/handle:bg-ring group-focus-visible/handle:opacity-100 group-active/handle:bg-ring group-active/handle:opacity-100 motion-reduce:transition-none pointer-coarse:opacity-100",
          variant === "inset"
            ? "h-8 w-1 rounded-full group-focus-visible/handle:h-14"
            : "h-full w-0.75 pointer-coarse:h-8 pointer-coarse:rounded-full"
        )}
      />
    </div>
  )
}

/**
 * One row, 56px like the page's header, so the line under them runs across
 * both. On a card of its own the line only comes once something is scrolled
 * under it, and belongs to what scrolls.
 * It leaves room for the sheet's close button.
 */
function SidePanelHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="side-panel-header"
      className={cn(
        "flex h-14 shrink-0 items-center gap-2 border-b px-5 group-data-[docked=false]/side-panel:pr-14 md:group-data-[docked=false]/side-panel:pr-13 group-data-[variant=inset]/side-panel:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function SidePanelTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="side-panel-title"
      className={cn("min-w-0 flex-1 truncate text-lead font-medium", className)}
      {...props}
    />
  )
}

/** What scrolls. */
function SidePanelContent({
  line = true,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** The line that comes over it on scrolling, in an inset panel. Not under tabs, which have one of their own. */
  line?: boolean
}) {
  const scroller = useScrollFocus<HTMLDivElement>()

  return (
    <div
      ref={scroller}
      data-slot="side-panel-content"
      className={cn(
        "relative flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain fade-edges [--focus-outline-offset:-2px]",
        line && "group-data-[variant=inset]/side-panel:fade-line",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

/** A part of the panel, with a line between it and the one before. */
function SidePanelSection({
  title,
  note,
  action,
  foldable = false,
  defaultOpen = true,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title?: React.ReactNode
  /** Beside the title, quieter: a count. */
  note?: React.ReactNode
  /** At the other end of the title's row. */
  action?: React.ReactNode
  /** Its title folds it away. */
  foldable?: boolean
  defaultOpen?: boolean
}) {
  const id = React.useId()

  const name = (
    <>
      {title}
      {note !== undefined && (
        <span className="font-normal text-muted-foreground tabular-nums">{note}</span>
      )}
    </>
  )
  const section = (
    <section
      aria-labelledby={title ? id : undefined}
      data-slot="side-panel-section"
      className={cn(
        "mx-5 shrink-0 border-t py-4 first:border-t-0",
        // Under a header without a line there's room enough.
        "group-data-[variant=inset]/side-panel:[[data-slot=side-panel-header]+[data-slot=side-panel-content]_&]:first:pt-0",
        className
      )}
      {...props}
    >
      {title && (
        <div className="flex min-h-7 items-center gap-2">
          <h3 id={id} className="flex min-w-0 items-center gap-1.5 font-medium">
            {foldable ? (
              <CollapsibleTrigger className="group/fold -mx-1.5 flex min-w-0 items-center gap-1.5 rounded-sm px-1.5 py-1">
                {name}
                <AltArrowDownIcon
                  aria-hidden="true"
                  className="size-3 shrink-0 text-icon transition-[rotate] duration-(--acc-chevron) ease-(--acc-ease) group-data-[state=closed]/fold:-rotate-90 motion-reduce:transition-none"
                />
              </CollapsibleTrigger>
            ) : (
              name
            )}
          </h3>
          {action && (
            <div
              className={cn(
                "ml-auto flex shrink-0 items-center gap-1",
                // Without a border, it's what the button says that ends where the panel's content does.
                "[&>:is([data-variant=ghost],[data-variant=link])]:last:data-[size=sm]:-mr-3 [&>:is([data-variant=ghost],[data-variant=link])]:last:data-[size=xs]:-mr-2"
              )}
            >
              {action}
            </div>
          )}
        </div>
      )}
      {foldable ? (
        <CollapsibleContent>
          <div className="pt-2">{children}</div>
        </CollapsibleContent>
      ) : title ? (
        <div className="pt-2">{children}</div>
      ) : (
        children
      )}
    </section>
  )

  return foldable ? (
    <Collapsible asChild defaultOpen={defaultOpen}>
      {section}
    </Collapsible>
  ) : (
    section
  )
}

/** Stays at the bottom while the rest scrolls: what to do with what's shown. */
function SidePanelFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="side-panel-footer"
      className={cn("flex shrink-0 items-center gap-2 border-t px-5 py-3", className)}
      {...props}
    />
  )
}

export {
  SIDE_PANEL_MAX_WIDTH,
  SIDE_PANEL_MIN_WIDTH,
  SIDE_PANEL_PAGE_MIN_WIDTH,
  SIDE_PANEL_WIDTH,
  SidePanel,
  SidePanelContent,
  SidePanelFooter,
  SidePanelHeader,
  SidePanelProvider,
  SidePanelSection,
  SidePanelTitle,
  SidePanelTrigger,
  useSidePanel,
}
