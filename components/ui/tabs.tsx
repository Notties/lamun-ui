"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Tabs as TabsPrimitive } from "radix-ui"

import { setRefs } from "@/lib/refs"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list relative inline-flex w-fit items-center justify-center-safe text-muted-foreground group-data-horizontal/tabs:h-9.5 pointer-coarse:group-data-horizontal/tabs:h-11 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col",
  {
    variants: {
      variant: {
        default: "rounded-md border border-border bg-muted p-0.5",
        line: "gap-1 rounded-none bg-transparent group-data-horizontal/tabs:border-b",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

// transitions.dev's tabs sliding (16): one indicator, the pill or the
// underline, slides to the active tab on a spring. Each tab paints its own
// active look until the indicator has measured (data-indicator="ready"), so
// the first paint is right without JavaScript. Resizes move it without a
// transition, so it never slides in from nowhere.
function TabsList({
  className,
  variant = "default",
  children,
  ref,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>) {
  const listRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const list = listRef.current
    const indicator = list?.querySelector<HTMLElement>('[data-slot="tabs-indicator"]')
    if (!list || !indicator) {
      return
    }

    const place = (animate: boolean) => {
      const active = list.querySelector<HTMLElement>(
        '[data-slot="tabs-trigger"][data-state="active"]'
      )
      if (!active) {
        delete list.dataset.indicator
        return
      }
      if (!animate) {
        indicator.style.transition = "none"
      }
      // Sub-pixel boxes, with any transform divided out: a list inside a
      // dialog that is still scaling in measures as it will rest.
      const listBox = list.getBoundingClientRect()
      const box = active.getBoundingClientRect()
      const scale =
        Math.abs(listBox.width - list.offsetWidth) < 1 ? 1 : listBox.width / list.offsetWidth
      const px = (value: number) => `${value / scale}px`
      list.style.setProperty("--tabs-indicator-x", px(box.left - listBox.left - list.clientLeft * scale))
      list.style.setProperty("--tabs-indicator-y", px(box.top - listBox.top - list.clientTop * scale))
      list.style.setProperty("--tabs-indicator-w", px(box.width))
      list.style.setProperty("--tabs-indicator-h", px(box.height))
      if (!animate) {
        void indicator.offsetWidth
        indicator.style.transition = ""
      }
      list.dataset.indicator = "ready"
    }

    const resize = new ResizeObserver(() => place(false))
    const observeTriggers = () => {
      resize.disconnect()
      resize.observe(list)
      list
        .querySelectorAll('[data-slot="tabs-trigger"]')
        .forEach((trigger) => resize.observe(trigger))
    }
    const mutation = new MutationObserver((records) => {
      if (records.some((record) => record.type === "childList")) {
        observeTriggers()
      }
      place(records.some((record) => record.type === "attributes"))
    })

    place(false)
    observeTriggers()
    mutation.observe(list, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["data-state"],
    })
    return () => {
      resize.disconnect()
      mutation.disconnect()
    }
  }, [])

  return (
    <TabsPrimitive.List
      ref={setRefs(listRef, ref)}
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    >
      <span
        aria-hidden="true"
        data-slot="tabs-indicator"
        className={cn(
          "pointer-events-none absolute top-0 left-0 opacity-0 transition-[translate,width,height] duration-(--tabs-dur) ease-(--tabs-ease) motion-reduce:transition-none group-data-[indicator=ready]/tabs-list:opacity-100",
          "group-data-[variant=default]/tabs-list:h-(--tabs-indicator-h) group-data-[variant=default]/tabs-list:w-(--tabs-indicator-w) group-data-[variant=default]/tabs-list:translate-x-(--tabs-indicator-x) group-data-[variant=default]/tabs-list:translate-y-(--tabs-indicator-y) group-data-[variant=default]/tabs-list:rounded-[calc(var(--radius-md)-3px)] group-data-[variant=default]/tabs-list:bg-card group-data-[variant=default]/tabs-list:shadow-[0_0_0_1px_var(--border),var(--shadow-resting)]",
          // The underline sits where each tab drew its own: inside the tab's
          // 1px border, on its bottom (or right) edge. It never reaches past
          // the list, which may scroll (overflow-x-auto).
          "group-data-[variant=line]/tabs-list:bg-primary group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:top-auto group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:bottom-0 group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:h-0.5 group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:w-[calc(var(--tabs-indicator-w)-2px)] group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:translate-x-[calc(var(--tabs-indicator-x)+1px)] group-data-vertical/tabs:group-data-[variant=line]/tabs-list:w-0.5 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:h-[calc(var(--tabs-indicator-h)-2px)] group-data-vertical/tabs:group-data-[variant=line]/tabs-list:translate-x-[calc(var(--tabs-indicator-x)+var(--tabs-indicator-w)-1px+var(--spacing)*0.5)] group-data-vertical/tabs:group-data-[variant=line]/tabs-list:translate-y-[calc(var(--tabs-indicator-y)+1px)]"
        )}
      />
      {children}
    </TabsPrimitive.List>
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-[calc(var(--radius-md)-3px)] border border-transparent px-3 text-sm font-medium whitespace-nowrap text-soft-foreground transition-colors duration-(--tabs-dur) ease-(--tabs-ease) group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground disabled:pointer-events-none disabled:opacity-40 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[variant=default]/tabs-list:data-active:bg-card group-data-[variant=default]/tabs-list:data-active:shadow-[0_0_0_1px_var(--border),var(--shadow-resting)] data-active:text-link data-active:hover:text-link",
        // Once the sliding indicator has measured, it paints the active look.
        "group-data-[indicator=ready]/tabs-list:data-active:bg-transparent! group-data-[indicator=ready]/tabs-list:data-active:shadow-none! group-data-[indicator=ready]/tabs-list:after:hidden",
        "group-data-[variant=line]/tabs-list:rounded-sm group-data-[variant=line]/tabs-list:[--focus-outline-offset:-2px] group-data-[variant=line]/tabs-list:hover:bg-transparent",
        "after:absolute after:bg-primary after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:-bottom-px group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 rounded-md text-sm [--focus-outline-offset:4px]", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
