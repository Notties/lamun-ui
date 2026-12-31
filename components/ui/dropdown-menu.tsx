"use client"

import * as React from "react"
import { cn } from "cn"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"
import { AltArrowRightIcon, CheckIcon } from "@solar-icons/react/linear"

import { CheckboxMark, checkboxBox } from "@/components/ui/checkbox"
import { MenuHighlight } from "@/components/ui/menu-highlight"
import { SwitchMark } from "@/components/ui/switch"
import { useMenuHighlight } from "@/hooks/use-menu-highlight"

function DropdownMenu({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return (
    <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
  )
}

function DropdownMenuTrigger({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      {...props}
    />
  )
}

/** What scrolls in a menu that's taller than the window. The menu's own background stays, so its ends can fade. */
function MenuRows({ highlight, children }: { highlight: React.Ref<HTMLSpanElement>; children: React.ReactNode }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col pop-inside">
      <div className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-1 fade-edges in-data-[state=closed]:overflow-hidden">
        <MenuHighlight ref={highlight} />
        {children}
      </div>
    </div>
  )
}

function DropdownMenuContent({
  className,
  align = "start",
  sideOffset = 6,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  const { highlight, menuProps } = useMenuHighlight()

  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        align={align}
        className={cn(
          "z-50 flex max-h-(--radix-dropdown-menu-content-available-height) w-(--radix-dropdown-menu-trigger-width) min-w-48 origin-(--radix-dropdown-menu-content-transform-origin) flex-col overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-popover menu-pop",
          className
        )}
        {...menuProps}
        {...props}
      >
        <MenuRows highlight={highlight}>{children}</MenuRows>
      </DropdownMenuPrimitive.Content>
    </DropdownMenuPrimitive.Portal>
  )
}

function DropdownMenuGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "group/dropdown-menu-item relative flex min-h-7.5 cursor-pointer pointer-coarse:min-h-11 items-center gap-2 rounded-(--radius-item) px-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground in-data-[highlight=ready]:focus:bg-transparent data-inset:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:[&_svg]:text-current! data-[variant=destructive]:focus:bg-destructive/8 in-data-[highlight=ready]:data-[variant=destructive]:focus:bg-transparent data-[variant=destructive]:focus:text-destructive data-disabled:pointer-events-none data-disabled:opacity-40 data-[variant=destructive]:data-disabled:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [:where(&_svg)]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

const checkItem =
  "relative flex min-h-7.5 cursor-pointer pointer-coarse:min-h-11 items-center gap-2 rounded-(--radius-item) px-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground in-data-[highlight=ready]:focus:bg-transparent data-disabled:pointer-events-none data-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [:where(&_svg)]:text-muted-foreground"

/** Its box shows before anything is ticked, so it doesn't look like a command. */
function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn(checkItem, className)}
      checked={checked}
      {...props}
    >
      <DropdownMenuPrimitive.ItemIndicator
        forceMount
        data-slot="dropdown-menu-checkbox-item-indicator"
        className={cn(checkboxBox, "size-4 pointer-coarse:size-5")}
      >
        <CheckboxMark />
      </DropdownMenuPrimitive.ItemIndicator>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  )
}

/** Something that's on or off by itself, and stays that way: the whole line turns it. The menu stays open, so what it's now can be seen. */
function DropdownMenuSwitchItem({
  className,
  children,
  checked,
  onSelect,
  ...props
}: Omit<React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>, "checked"> & { checked: boolean }) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-switch-item"
      className={cn(checkItem, className)}
      checked={checked}
      onSelect={(event) => {
        event.preventDefault()
        onSelect?.(event)
      }}
      {...props}
    >
      {children}
      <SwitchMark checked={checked} className="ml-auto" />
    </DropdownMenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  )
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn(
        "relative flex min-h-7.5 cursor-pointer pointer-coarse:min-h-11 items-center gap-2 rounded-(--radius-item) pr-8 pl-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground in-data-[highlight=ready]:focus:bg-transparent data-[state=checked]:bg-info data-[state=checked]:focus:bg-info! data-inset:pl-8 data-disabled:pointer-events-none data-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [:where(&_svg)]:text-muted-foreground",
        className
      )}
      {...props}
    >
      <span
        className="pointer-events-none absolute right-2 flex items-center justify-center"
        data-slot="dropdown-menu-radio-item-indicator"
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon className="text-link" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  )
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "px-2 pt-1.5 pb-1 text-xs font-medium text-muted-foreground data-inset:pl-8",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("mx-1 my-1 h-px bg-border/60", className)}
      {...props}
    />
  )
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn("ml-auto text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function DropdownMenuSub({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "flex min-h-7.5 cursor-pointer pointer-coarse:min-h-11 items-center gap-2 rounded-(--radius-item) px-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground in-data-[highlight=ready]:focus:bg-transparent data-inset:pl-8 data-open:bg-accent data-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [:where(&_svg)]:text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
      <AltArrowRightIcon className="ml-auto size-3 text-icon" />
    </DropdownMenuPrimitive.SubTrigger>
  )
}

/** On its own beside the menu: inside it, the edges of what scrolls would cut it off. */
function DropdownMenuSubContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  const { highlight, menuProps } = useMenuHighlight()

  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.SubContent
        data-slot="dropdown-menu-sub-content"
        className={cn(
          "z-50 flex max-h-(--radix-dropdown-menu-content-available-height) min-w-40 origin-(--radix-dropdown-menu-content-transform-origin) flex-col overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-popover menu-pop",
          className
        )}
        {...menuProps}
        {...props}
      >
        <MenuRows highlight={highlight}>{children}</MenuRows>
      </DropdownMenuPrimitive.SubContent>
    </DropdownMenuPrimitive.Portal>
  )
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuSwitchItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}
