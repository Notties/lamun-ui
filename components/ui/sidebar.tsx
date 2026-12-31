"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"
import { AltArrowRightIcon, PanelLeftIcon } from "@solar-icons/react/linear"

import { useIsMobile } from "@/hooks/use-mobile"
import { pressedLetter } from "@/lib/keys"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const SIDEBAR_COOKIE_NAME = "sidebar_state"
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = "15rem"
const SIDEBAR_WIDTH_MOBILE = "18rem"
const SIDEBAR_WIDTH_ICON = "3rem"
const SIDEBAR_KEYBOARD_SHORTCUT = "b"
const SIDEBAR_PEEK_HIDE_DELAY = 250

type SidebarContextProps = {
  state: "expanded" | "collapsed"
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
  /** Whether a closed sidebar can peek (see `peekOnHover`). */
  peekOnHover: boolean
  /** A closed sidebar showing over the page (see `peekOnHover`). */
  peek: boolean
  showPeek: () => void
  hidePeek: () => void
}

const SidebarContext = React.createContext<SidebarContextProps | null>(null)

/**
 * How the rows look. "site" is for finding something to read: medium weight,
 * 18px icons, gray for the page that's open. "app" is for a tool people work in
 * all day: 32px rows in normal weight, 16px icons (18px where they're all there
 * is), and the accent for the page that's open.
 */
type SidebarLook = "site" | "app"

/**
 * What a row knows about where it is: the look of its sidebar, whether only the
 * icons show (`rail`), and whether it's in the panel a section opens beside
 * those (`beside`), which is outside the sidebar.
 */
const SidebarRowsContext = React.createContext<{
  look: SidebarLook
  rail?: boolean
  beside?: boolean
}>({ look: "site" })

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }

  return context
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  peekOnHover = false,
  keyboardShortcut = true,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /**
   * While the sidebar is closed on desktop, hovering the trigger or the screen
   * edge shows it over the page, full height. The trigger is
   * under it then, so put a `SidebarTrigger` in the sidebar to keep it open.
   */
  peekOnHover?: boolean
  /**
   * Ctrl+B (⌘B on a Mac) toggles the sidebar. Turn it off when another
   * sidebar on the page owns the shortcut.
   */
  keyboardShortcut?: boolean
}) {
  const isMobile = useIsMobile()
  const [openMobile, setOpenMobile] = React.useState(false)
  const [peekRequested, setPeekRequested] = React.useState(false)
  const hideTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen)
  const open = openProp ?? _open
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value
      if (setOpenProp) {
        setOpenProp(openState)
      } else {
        _setOpen(openState)
      }
      // Opening, closing or toggling ends a peek.
      setPeekRequested(false)

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
    },
    [setOpenProp, open]
  )

  const peek = peekRequested && peekOnHover && !open && !isMobile

  const showPeek = React.useCallback(() => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current)
      hideTimer.current = null
    }
    if (peekOnHover && !open && !isMobile) {
      setPeekRequested(true)
    }
  }, [peekOnHover, open, isMobile])

  // Hiding waits a moment, so the pointer can cross from the trigger to the
  // panel (showPeek cancels it).
  const hidePeek = React.useCallback(() => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current)
    }
    hideTimer.current = setTimeout(() => {
      hideTimer.current = null
      setPeekRequested(false)
    }, SIDEBAR_PEEK_HIDE_DELAY)
  }, [])

  React.useEffect(() => {
    const timer = hideTimer
    return () => {
      if (timer.current) {
        clearTimeout(timer.current)
      }
    }
  }, [])

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open)
  }, [isMobile, setOpen, setOpenMobile])

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    if (!keyboardShortcut) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        pressedLetter(event) === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault()
        toggleSidebar()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [keyboardShortcut, toggleSidebar])

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed"

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
      peekOnHover,
      peek,
      showPeek,
      hidePeek,
    }),
    [
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
      peekOnHover,
      peek,
      showPeek,
      hidePeek,
    ]
  )

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        data-slot="sidebar-wrapper"
        style={
          {
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            ...style,
          } as React.CSSProperties
        }
        className={cn(
          "group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  look = "site",
  className,
  children,
  dir,
  ...props
}: React.ComponentProps<"div"> & {
  side?: "left" | "right"
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
  /** "site" to find something to read, "app" for a tool people work in all day. */
  look?: SidebarLook
}) {
  const {
    isMobile,
    state,
    openMobile,
    setOpenMobile,
    peekOnHover,
    peek,
    showPeek,
    hidePeek,
  } = useSidebar()
  const containerRef = React.useRef<HTMLDivElement>(null)
  const rail = collapsible === "icon" && state === "collapsed" && !isMobile
  const rows = React.useMemo(() => ({ look, rail }), [look, rail])

  // While peeking, follow where the pointer is rather than mouseleave: a menu
  // opened from the sidebar renders in a portal and can close under the
  // pointer, after which no mouseleave ever comes. The panel, its trigger and
  // edge zone count as inside, and so does anywhere while one of the
  // sidebar's menus is open.
  React.useEffect(() => {
    const container = containerRef.current
    if (!peek || !container) {
      return
    }

    const wrapper = container.closest('[data-slot="sidebar-wrapper"]')
    const covers = (element: Element, x: number, y: number) => {
      const rect = element.getBoundingClientRect()
      return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom
    }
    const isInside = (x: number, y: number) =>
      container.querySelector('[aria-haspopup][aria-expanded="true"]') !== null ||
      covers(container, x, y) ||
      Array.from(
        wrapper?.querySelectorAll(
          '[data-sidebar="trigger"], [data-slot="sidebar-peek-zone"]'
        ) ?? []
      ).some(
        (element) =>
          element.closest('[data-slot="sidebar-wrapper"]') === wrapper &&
          covers(element, x, y)
      )

    let pointer: { x: number; y: number } | null = null
    let inside = true
    const update = () => {
      if (!pointer) {
        return
      }
      const next = isInside(pointer.x, pointer.y)
      if (next) {
        showPeek()
      } else if (inside) {
        hidePeek()
      }
      inside = next
    }
    const onPointerMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY }
      update()
    }

    // A menu that closes under a still pointer sends no pointer event.
    const observer = new MutationObserver(update)
    observer.observe(container, {
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-expanded"],
    })
    document.addEventListener("pointermove", onPointerMove, { passive: true })
    return () => {
      observer.disconnect()
      document.removeEventListener("pointermove", onPointerMove)
    }
  }, [peek, showPeek, hidePeek])

  if (collapsible === "none") {
    return (
      <SidebarRowsContext value={rows}>
        <div
          data-slot="sidebar"
          data-look={look}
          className={cn(
            "flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </SidebarRowsContext>
    )
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          dir={dir}
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          className="w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground [&>div>button]:hidden"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
          side={side}
          aria-describedby={undefined}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>{props["aria-label"] ?? "Sidebar"}</SheetTitle>
          </SheetHeader>
          <SidebarRowsContext value={rows}>
            <div className="flex h-full w-full flex-col">{children}</div>
          </SidebarRowsContext>
        </SheetContent>
      </Sheet>
    )
  }

  // The room kept around the sidebar. In an app the rows keep 8px from the
  // window themselves, and as much from the page's card.
  const padded = variant === "floating" || (variant === "inset" && look === "site")

  return (
    <div
      // transitions.dev's panel clocks: open in 280ms, close in 180ms, on
      // the smooth ease-out. Everything that moves reads --sidebar-duration,
      // so the sidebar, the gap and its labels stay in step.
      className={cn(
        "group peer hidden text-sidebar-foreground [--sidebar-duration:var(--panel-close-dur)] data-[state=expanded]:[--sidebar-duration:var(--panel-open-dur)] md:block",
        look === "app" && "[--sidebar-width-icon:3.5rem]"
      )}
      data-look={look}
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
      data-slot="sidebar"
    >
      {/* With peekOnHover, the screen edge on the sidebar's side peeks it too
          while it is closed. */}
      {peekOnHover && state === "collapsed" && (
        <div
          aria-hidden="true"
          data-slot="sidebar-peek-zone"
          data-side={side}
          className="fixed inset-y-0 z-20 w-2 data-[side=left]:left-0 data-[side=right]:right-0"
          onMouseEnter={showPeek}
        />
      )}
      {/* This is what handles the sidebar gap on desktop */}
      <div
        data-slot="sidebar-gap"
        className={cn(
          "relative w-(--sidebar-width) bg-transparent transition-[width] duration-(--sidebar-duration) ease-(--panel-ease) motion-reduce:transition-none",
          "group-data-[collapsible=offcanvas]:w-0",
          "group-data-[side=right]:rotate-180",
          padded
            ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)"
        )}
      />
      <div
        ref={containerRef}
        data-slot="sidebar-container"
        data-side={side}
        data-peek={peek ? "true" : undefined}
        className={cn(
          // It slides with translate, which the GPU moves without a layout, in
          // step with the gap's width. z-20 keeps it above a sticky z-10 header
          // while it slides, peeking or not.
          "fixed inset-y-0 z-20 hidden h-svh w-(--sidebar-width) transition-[translate,width,box-shadow] duration-(--sidebar-duration) ease-(--panel-ease) motion-reduce:transition-none data-[peek=true]:[--sidebar-duration:var(--panel-open-dur)] data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:-translate-x-full data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:translate-x-full md:flex",
          // Adjust the padding for floating and inset variants.
          padded
            ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)",
          variant === "inset" && !padded && "py-2",
          // The line takes no room, so the rows' last pixel is a whole one on a
          // screen scaled to 125% or 150% too; a border left bits of the labels
          // behind there as the sidebar folded.
          variant === "sidebar" &&
            "after:pointer-events-none after:absolute after:inset-y-0 after:w-px after:bg-sidebar-border group-data-[side=left]:after:right-0 group-data-[side=right]:after:left-0",
          // A peek shows a closed sidebar as it looks open, over the page and
          // its header; important beats the offcanvas offset. The shadow
          // fades with the slide.
          "data-[peek=true]:translate-x-0! data-[peek=true]:shadow-popover",
          className
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          className={cn(
            "flex size-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:shadow-sm group-data-[variant=floating]:ring-1 group-data-[variant=floating]:ring-sidebar-border",
            // The edge wipes over the labels as it folds, without an ellipsis in each.
            look === "app" && "group-data-[collapsible=icon]:[&_span]:text-clip!"
          )}
        >
          <SidebarRowsContext value={rows}>{children}</SidebarRowsContext>
        </div>
      </div>
    </div>
  )
}

// Hovering the trigger starts a peek; Sidebar ends it once the pointer is
// elsewhere.
function SidebarTrigger({
  label = "Toggle Sidebar",
  className,
  onClick,
  onMouseEnter,
  ...props
}: React.ComponentProps<typeof Button> & {
  /** What it's called. It can say what a press will do: "Fold the sidebar". */
  label?: string
}) {
  const { isMobile, open, openMobile, toggleSidebar, showPeek } = useSidebar()

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      data-sound={(isMobile ? openMobile : open) ? "collapse" : "expand"}
      variant="ghost"
      size="icon-sm"
      className={cn("text-icon hover:text-foreground", className)}
      onClick={(event) => {
        onClick?.(event)
        toggleSidebar()
      }}
      onMouseEnter={(event) => {
        onMouseEnter?.(event)
        showPeek()
      }}
      {...props}
    >
      <PanelLeftIcon />
      <span className="sr-only">{label}</span>
    </Button>
  )
}

function SidebarRail({ label = "Toggle Sidebar", className, ...props }: React.ComponentProps<"button"> & { label?: string }) {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label={label}
      tabIndex={-1}
      onClick={toggleSidebar}
      title={label}
      className={cn(
        "absolute inset-y-0 z-20 hidden w-4 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:start-1/2 after:w-[2px] hover:after:bg-sidebar-border sm:flex ltr:-translate-x-1/2 rtl:-translate-x-1/2",
        "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
        "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full hover:group-data-[collapsible=offcanvas]:bg-sidebar",
        "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
        className
      )}
      {...props}
    />
  )
}

// The page's main landmark. asChild renders another element, for a sidebar
// that sits inside a page with its own main (a demo, a settings panel).
function SidebarInset({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"main"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "main"

  return (
    <Comp
      data-slot="sidebar-inset"
      className={cn(
        // min-w-0: the page shrinks beside the sidebar instead of growing to
        // fit wide content, which scrolls in its own container.
        "relative flex w-full min-w-0 flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[collapsible=offcanvas]:ml-2",
        // On the gray it's a card, and as white as one.
        "md:peer-data-[variant=inset]:[--background:var(--card)] md:has-[~[data-variant=inset]]:[--background:var(--card)]",
        // A right sidebar comes after the inset.
        "md:has-[~[data-variant=inset]]:m-2 md:has-[~[data-variant=inset]]:mr-0 md:has-[~[data-variant=inset]]:rounded-xl md:has-[~[data-variant=inset]]:shadow-sm md:has-[~[data-variant=inset][data-collapsible=offcanvas]]:mr-2",
        className
      )}
      {...props}
    />
  )
}

function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      className={cn("h-8 w-full shadow-none", className)}
      {...props}
    />
  )
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  )
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  )
}

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn("mx-2 bg-sidebar-border data-[orientation=horizontal]:w-auto", className)}
      {...props}
    />
  )
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  const { look } = React.use(SidebarRowsContext)

  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
        "no-scrollbar flex min-h-0 flex-1 flex-col gap-0 overflow-auto fade-edges group-data-[collapsible=icon]:overflow-hidden",
        look === "app" && "group-data-[collapsible=icon]:gap-px",
        className
      )}
      {...props}
    />
  )
}

// The room around a group is for its caption and its rows. An app's sidebar
// that's down to its icons has one or two left of each, so there they close up
// into one list, as far apart as the rows of a group.
function SidebarGroup({
  railLine = false,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  /** A line above it in an app's sidebar that's down to its icons, where another kind of thing starts. */
  railLine?: boolean
}) {
  const { look } = React.use(SidebarRowsContext)

  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn(
        "relative flex w-full min-w-0 flex-col p-2",
        look === "app" && "group-data-[collapsible=icon]:py-0",
        // 8px to the row above, which has 1px of it already, and 8px to the row below.
        look === "app" &&
          railLine &&
          "group-data-[collapsible=icon]:mt-1.75 group-data-[collapsible=icon]:pt-2.25 group-data-[collapsible=icon]:before:absolute group-data-[collapsible=icon]:before:inset-x-4 group-data-[collapsible=icon]:before:top-0 group-data-[collapsible=icon]:before:h-px group-data-[collapsible=icon]:before:bg-sidebar-border",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroupLabel({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"
  const { look } = React.use(SidebarRowsContext)

  return (
    <Comp
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      className={cn(
        "flex shrink-0 items-center rounded-(--radius-row) text-muted-foreground transition-[margin,opacity] duration-(--sidebar-duration) ease-(--panel-ease) group-data-[collapsible=icon]:opacity-0 [&>svg]:size-4 [&>svg]:shrink-0",
        "h-7 text-xs font-medium group-data-[collapsible=icon]:-mt-7",
        look === "app" ? "px-3" : "px-2",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroupAction({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  const { look } = React.use(SidebarRowsContext)

  return (
    <Comp
      data-slot="sidebar-group-action"
      data-sidebar="group-action"
      className={cn(
        "absolute flex aspect-square items-center justify-center rounded-sm p-0 text-icon transition-transform group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground in-data-[slot=sidebar-section-action]:relative in-data-[slot=sidebar-section-action]:inset-0 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
        look === "app" ? "top-2.5 right-4 w-6" : "top-3 right-3 w-5",
        className
      )}
      {...props}
    />
  )
}

const sidebarSectionHeadingVariants = cva(
  "group/section-heading flex w-full items-center overflow-hidden rounded-(--radius-row) text-left active:bg-sidebar-accent aria-[haspopup=dialog]:aria-expanded:bg-sidebar-accent [&>svg]:shrink-0",
  {
    variants: {
      look: { site: "gap-2 px-2", app: "gap-2.5 px-3" },
      variant: {
        label:
          "h-7 text-xs font-medium text-muted-foreground hover:text-foreground pointer-coarse:h-9",
        row: "text-sm hover:bg-sidebar-accent",
      },
      // The page that's open is in it, out of sight.
      isActive: { true: "" },
      // Only its icon shows, whichever of the two it is.
      rail: {
        true: "text-sm hover:bg-sidebar-accent",
      },
    },
    compoundVariants: [
      {
        look: "site",
        variant: "row",
        class:
          "h-7.5 font-medium text-sidebar-foreground [&>svg]:size-4.5 [&>svg]:text-icon",
      },
      {
        look: "app",
        variant: "row",
        class:
          "h-8 text-foreground transition-[gap] duration-(--sidebar-duration) ease-(--panel-ease) motion-reduce:transition-none pointer-coarse:h-10 [&>svg]:size-4 [&>svg]:text-soft-foreground",
      },
      { look: "site", rail: true, class: "size-8! p-[7px]! [&>svg]:size-4.5" },
      { look: "app", rail: true, class: "h-8 gap-4 pointer-coarse:h-10 [&>svg]:-mx-px [&>svg]:size-4.5 [&>svg]:text-soft-foreground" },
      {
        look: "site",
        isActive: true,
        class: "text-sidebar-accent-foreground [&>svg]:text-sidebar-accent-foreground",
      },
      { look: "site", isActive: true, rail: true, class: "bg-sidebar-accent" },
      {
        look: "app",
        isActive: true,
        class: "text-info-foreground hover:text-info-foreground [&>svg]:text-info-foreground",
      },
      { look: "app", isActive: true, rail: true, class: "bg-info hover:bg-info" },
    ],
  }
)

/**
 * Rows need a tooltip only on the rail, where they're down to their icons.
 * Elsewhere it doesn't open at all: out of sight, it would still take the first
 * Escape from the panel or the drawer around it. Nor does it count as open: it's
 * the tooltip on screen that notices the pointer leaving, so one that isn't there
 * would never close, and be seen as soon as the sidebar folds.
 */
function useRailTip(shows: boolean) {
  const [open, setOpen] = React.useState(false)
  if (open && !shows) setOpen(false)
  return { open: open && shows, onOpenChange: (next: boolean) => setOpen(next && shows) }
}

/** Rows in a panel beside the sidebar, which have room for their words even when the sidebar is down to its icons. */
function SidebarBeside({ children }: { children: React.ReactNode }) {
  const { look } = React.use(SidebarRowsContext)
  const rows = React.useMemo(() => ({ look, beside: true }), [look])
  return <SidebarRowsContext value={rows}>{children}</SidebarRowsContext>
}

/**
 * A part of the sidebar that folds under its heading. In a sidebar that's down
 * to its icons, the section's own icon stays and opens what's in it to the side.
 */
function SidebarSection({
  variant = "label",
  title,
  icon,
  action,
  isActive = false,
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  /**
   * "label" is a small caption over rows of its own. "row" looks like the rows
   * around it, with its icon, for a folder of pages.
   */
  variant?: "label" | "row"
  title: string
  /** A label shows it only in a sidebar that's down to its icons. */
  icon: React.ReactNode
  /** At the end of the heading: a `SidebarGroupAction`, such as + to add to it. */
  action?: React.ReactNode
  /** The page that's open is in it. The heading says so while its rows are out of sight. */
  isActive?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const { look, rail = false } = React.use(SidebarRowsContext)
  const [ownOpen, setOwnOpen] = React.useState(defaultOpen)
  const [beside, setBeside] = React.useState(false)
  const tip = useRailTip(rail && !beside)
  const id = React.useId()
  const open = openProp ?? ownOpen
  const shown = open && !rail
  const row = variant === "row"
  const end = action && (
    <div
      data-slot="sidebar-section-action"
      className={cn(
        "absolute top-0 right-2 flex items-center",
        row ? "h-8 pointer-coarse:h-10" : "h-7 pointer-coarse:h-9"
      )}
    >
      {action}
    </div>
  )

  return (
    <Popover
      open={rail && beside}
      // The heading has one job at a time: it folds the section, or opens it
      // beside the rail.
      onOpenChange={(next) => {
        if (rail) {
          setBeside(next)
          return
        }
        setOwnOpen(!open)
        onOpenChange?.(!open)
      }}
    >
      <Collapsible
        open={shown}
        data-slot="sidebar-section"
        data-variant={variant}
        className={cn("relative", className)}
        {...props}
      >
        <Tooltip {...tip}>
          <TooltipTrigger asChild>
            <PopoverTrigger asChild>
              <button
                type="button"
                data-sidebar="section-heading"
                aria-expanded={rail ? beside : open}
                aria-haspopup={rail ? "dialog" : undefined}
                {...(!rail && { "aria-controls": id })}
                className={cn(
                  sidebarSectionHeadingVariants({
                    look,
                    variant,
                    rail,
                    isActive: isActive && !shown,
                  }),
                  action && !rail && "pr-9"
                )}
              >
                {(row || rail) && icon}
                <span className={cn("flex min-w-0 items-center gap-1", row && "flex-1 gap-2")}>
                  <span className={cn("truncate", row && "flex-1")}>{title}</span>
                  <AltArrowRightIcon
                    aria-hidden
                    className={cn(
                      "shrink-0 text-icon transition-[rotate,opacity] duration-(--acc-chevron) ease-(--acc-ease) motion-reduce:transition-none",
                      row ? "size-3.5" : "size-3",
                      open && "rotate-90",
                      // A caption is quiet while its rows are there: they can see it's open.
                      open &&
                        !row &&
                        "opacity-0 group-hover/section-heading:opacity-100 group-focus-visible/section-heading:opacity-100 pointer-coarse:opacity-100"
                    )}
                  />
                </span>
              </button>
            </PopoverTrigger>
          </TooltipTrigger>
          <TooltipContent side="right">{title}</TooltipContent>
        </Tooltip>
        {!rail && end}
        <CollapsibleContent id={id}>{children}</CollapsibleContent>
      </Collapsible>
      <PopoverContent
        side="right"
        align="start"
        sideOffset={12}
        aria-label={title}
        className="w-60 gap-0 p-2 text-sidebar-foreground"
        // The panel itself, so nothing in it looks picked and no tooltip opens.
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          ;(event.currentTarget as HTMLElement).focus()
        }}
        // Picking something from it is the end of it.
        onClick={(event) => {
          const picked = (event.target as Element).closest(
            '[data-sidebar="menu-button"], [data-sidebar="menu-sub-button"], [data-sidebar="group-action"]'
          )
          if (picked) setBeside(false)
        }}
      >
        <SidebarBeside>
          <div className="relative">
            <p
              aria-hidden
              className={cn(
                "flex h-8 items-center truncate text-xs font-medium text-muted-foreground",
                look === "app" ? "px-3" : "px-2"
              )}
            >
              {title}
            </p>
            {children}
            {end}
          </div>
        </SidebarBeside>
      </PopoverContent>
    </Popover>
  )
}

function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn("w-full text-sm", className)}
      {...props}
    />
  )
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn("flex w-full min-w-0 flex-col gap-px", className)}
      {...props}
    />
  )
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn("group/menu-item relative", className)}
      {...props}
    />
  )
}

// Hover only tints a row's background; the page that's open also colors its text
// and icon. The row stays tinted while one of its actions is hovered or has its
// menu open.
const sidebarMenuButtonVariants = cva(
  "peer/menu-button group/menu-button flex w-full items-center overflow-hidden rounded-(--radius-row) py-1 text-left text-sm text-sidebar-foreground hover:bg-sidebar-accent active:bg-sidebar-accent disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 has-[~[data-sidebar=menu-action]:hover]:bg-sidebar-accent has-[~[data-sidebar=menu-action][aria-haspopup][aria-expanded=true]]:bg-sidebar-accent data-open:hover:bg-sidebar-accent [&_svg]:shrink-0 [:where(&_svg)]:text-icon [&>span:last-child]:truncate",
  {
    variants: {
      look: {
        // 30px tall, medium weight, 18px icons; the open page goes dark on gray.
        site: "gap-2 px-2 font-medium transition-[width,height,padding] group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-[7px]! data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground [&_svg:not([class*='size-'])]:size-4.5 data-active:[:where(&_svg)]:text-sidebar-accent-foreground",
        // 32px tall, normal weight, 16px icons; the open page takes the accent.
        // The icon keeps its place while the sidebar folds: the gap grows, which
        // takes the label out of the 40px that are left, and so does the icon, by
        // 1px on each side, as it has to do without its word.
        app: "gap-2.5 px-3 text-foreground transition-[gap] duration-(--sidebar-duration) ease-(--panel-ease) group-has-data-[sidebar=menu-action]/menu-item:pr-9 group-data-[collapsible=icon]:gap-4 data-active:bg-info data-active:text-info-foreground data-active:hover:bg-info motion-reduce:transition-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:transition-[width,height,margin] [&_svg]:duration-(--sidebar-duration) [&_svg]:ease-(--panel-ease) motion-reduce:[&_svg]:transition-none group-data-[collapsible=icon]:[&_svg:not([class*='size-'])]:-mx-px group-data-[collapsible=icon]:[&_svg:not([class*='size-'])]:size-4.5 [:where(&_svg)]:text-soft-foreground data-active:[:where(&_svg)]:text-info-foreground",
      },
      variant: {
        default: "hover:bg-sidebar-accent",
        outline:
          "bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:shadow-[0_0_0_1px_var(--sidebar-accent)]",
      },
      size: { default: "", sm: "h-7 text-xs", lg: "h-12" },
    },
    compoundVariants: [
      { look: "site", size: "default", class: "h-7.5" },
      { look: "site", size: "lg", class: "group-data-[collapsible=icon]:p-0!" },
      { look: "app", size: "default", class: "h-8 pointer-coarse:h-10" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function SidebarMenuButton({
  asChild = false,
  isActive = false,
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
  isActive?: boolean
  tooltip?: string | React.ComponentProps<typeof TooltipContent>
} & Omit<VariantProps<typeof sidebarMenuButtonVariants>, "look">) {
  const Comp = asChild ? Slot.Root : "button"
  const { look, rail = false } = React.use(SidebarRowsContext)
  const tip = useRailTip(rail)

  const button = (
    <Comp
      data-slot="sidebar-menu-button"
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      // The current page, for screen readers; pass aria-current to override.
      aria-current={isActive ? "page" : undefined}
      className={cn(sidebarMenuButtonVariants({ look, variant, size }), className)}
      {...props}
    />
  )

  if (!tooltip) {
    return button
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    }
  }

  return (
    <Tooltip {...tip}>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side="right" align="center" {...tooltip} />
    </Tooltip>
  )
}

// Where something 20px tall sits in the middle of a row, by the row's size.
const besideRow: Record<SidebarLook, string> = {
  site: "top-1.25 peer-data-[size=default]/menu-button:top-1.25 peer-data-[size=lg]/menu-button:top-3.5 peer-data-[size=sm]/menu-button:top-1",
  app: "top-1.5 peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-3.5 peer-data-[size=sm]/menu-button:top-1 pointer-coarse:peer-data-[size=default]/menu-button:top-2.5",
}

// The buttons there: 20px, or 24px in the app look's taller rows.
const actionBesideRow: Record<SidebarLook, string> = {
  site: `right-1 w-5 ${besideRow.site}`,
  app: "top-1 right-2 w-6 peer-data-[size=default]/menu-button:top-1 peer-data-[size=lg]/menu-button:top-3 peer-data-[size=sm]/menu-button:top-0.5 pointer-coarse:peer-data-[size=default]/menu-button:top-2",
}

function SidebarMenuAction({
  className,
  asChild = false,
  showOnHover = false,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
  showOnHover?: boolean
}) {
  const Comp = asChild ? Slot.Root : "button"
  const { look } = React.use(SidebarRowsContext)

  return (
    <Comp
      data-slot="sidebar-menu-action"
      data-sidebar="menu-action"
      className={cn(
        "peer/menu-action absolute flex aspect-square items-center justify-center rounded-sm p-0 text-icon transition-transform group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
        actionBesideRow[look],
        // Hidden on desktop until its own row — the button and its actions,
        // not the pages nested in the item — is hovered or focused, or has a
        // menu open. Sibling selectors keep it to the row.
        showOnHover && [
          "peer-data-active/menu-button:text-sidebar-accent-foreground md:opacity-0",
          "peer-hover/menu-button:opacity-100 peer-focus-visible/menu-button:opacity-100",
          "hover:opacity-100 focus-visible:opacity-100 aria-expanded:opacity-100",
          "peer-hover/menu-action:opacity-100 peer-focus-visible/menu-action:opacity-100 peer-[[aria-haspopup][aria-expanded=true]]/menu-action:opacity-100",
          "has-[~[data-sidebar=menu-action]:hover]:opacity-100 has-[~[data-sidebar=menu-action]:focus-visible]:opacity-100 has-[~[data-sidebar=menu-action][aria-haspopup][aria-expanded=true]]:opacity-100",
        ],
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { look } = React.use(SidebarRowsContext)

  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(
        "pointer-events-none absolute flex items-center justify-center tabular-nums select-none",
        look === "app"
          ? // On a rail the number shrinks to a dot of the same color, cut out of
            // the icon. The open page's tint lets through what's under it.
            "right-2 h-5 min-w-5 px-1 text-xs text-muted-foreground peer-data-active/menu-button:text-info-foreground group-data-[collapsible=icon]:top-1! group-data-[collapsible=icon]:right-1.5 group-data-[collapsible=icon]:size-2 group-data-[collapsible=icon]:min-w-0 group-data-[collapsible=icon]:overflow-hidden group-data-[collapsible=icon]:rounded-full group-data-[collapsible=icon]:bg-current group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:text-[0px] group-data-[collapsible=icon]:ring-2 group-data-[collapsible=icon]:ring-sidebar group-data-[collapsible=icon]:peer-data-active/menu-button:shadow-[0_0_0_2px_var(--info),0_0_0_2px_var(--sidebar)] group-data-[collapsible=icon]:peer-data-active/menu-button:ring-0"
          : "right-1.5 h-5 min-w-5 rounded-sm px-1 text-xs font-medium text-muted-foreground group-data-[collapsible=icon]:hidden",
        besideRow[look],
        className
      )}
      {...props}
    />
  )
}

// FNV-1a with a final mix, so ids that differ by one character (as
// neighboring rows' do) give unrelated numbers.
function hashString(value: string) {
  let hash = 2166136261
  for (const char of value) {
    hash = Math.imul(hash ^ char.charCodeAt(0), 16777619)
  }
  hash ^= hash >>> 15
  hash = Math.imul(hash, 2246822507)
  hash ^= hash >>> 13
  return hash >>> 0
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & {
  showIcon?: boolean
}) {
  // Width between 50 and 90%, derived from useId instead of Math.random():
  // random values during render fail prerendering under Cache Components.
  const id = React.useId()
  const width = `${50 + (hashString(id) % 41)}%`
  const app = React.use(SidebarRowsContext).look === "app"

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn(
        "flex items-center rounded-(--radius-row)",
        app ? "h-8 gap-2.5 px-3 pointer-coarse:h-10" : "h-7.5 gap-2 px-2",
        className
      )}
      {...props}
    >
      {showIcon && (
        <Skeleton
          className={cn("shrink-0 rounded-sm", app ? "size-4" : "size-4.5")}
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="h-4 max-w-(--skeleton-width) flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  )
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  const { look, beside } = React.use(SidebarRowsContext)

  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(
        "flex min-w-0 flex-col group-data-[collapsible=icon]:hidden",
        look === "app"
          ? "gap-px"
          : "mx-3.5 translate-x-px gap-1 border-l border-sidebar-border px-2.5 py-0.5",
        // The line comes down from the middle of the icon above it, and leaves
        // the words of the rows in line with that heading's.
        look === "app" && !beside && "my-0.5 ml-5 border-l border-sidebar-border pl-1.25",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn("group/menu-sub-item relative", className)}
      {...props}
    />
  )
}

function SidebarMenuSubButton({
  asChild = false,
  size = "md",
  isActive = false,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
  size?: "sm" | "md"
  isActive?: boolean
}) {
  const Comp = asChild ? Slot.Root : "a"
  const { look } = React.use(SidebarRowsContext)

  return (
    <Comp
      data-slot="sidebar-menu-sub-button"
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      // The current page, for screen readers; pass aria-current to override.
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex min-w-0 items-center overflow-hidden rounded-(--radius-row) text-sidebar-foreground group-data-[collapsible=icon]:hidden hover:bg-sidebar-accent active:bg-sidebar-accent disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 data-[size=md]:text-sm data-[size=sm]:text-xs [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon",
        look === "app"
          ? "h-7.5 gap-2.5 px-3 data-active:bg-info data-active:text-info-foreground data-active:hover:bg-info pointer-coarse:h-10 data-active:[&>svg]:text-info-foreground"
          : "h-7 -translate-x-px gap-2 px-2 font-medium data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Sidebar,
  SidebarBeside,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSection,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}
