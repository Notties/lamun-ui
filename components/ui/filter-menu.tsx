"use client"

import * as React from "react"
import { cn } from "cn"
import { AltArrowDownIcon, CloseIcon } from "@solar-icons/react/linear"

import { BadgeCount } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type FilterOption<Value extends string = string> = {
  value: Value
  label: string
  /** A word or two after the label: "This month". */
  note?: string
  /** Under the label, for one that needs explaining. */
  about?: string
  icon?: React.ReactNode
  /** How many rows it would leave. */
  count?: number
  /** The heading it goes under. The headings show once there are two of them. */
  group?: string
}

/** The look of a filter that's on, as in Filter Toolbar. Its tint is over the card's white, as a gray page would leave the words too pale. */
const appliedLook =
  "border-link/20 bg-card bg-linear-to-r from-info to-info text-soft-foreground hover:border-link/30 hover:bg-card hover:text-soft-foreground aria-[haspopup]:aria-expanded:border-link/30 aria-[haspopup]:aria-expanded:bg-card"

const selectedWords = (count: number) => `${count} selected`

/**
 * One thing to filter by. Closed it's a word; once something is ticked it
 * says what it does, "Status · Open", with a cross to take it off again.
 */
function FilterMenu<Value extends string>({
  label,
  heading,
  icon,
  options,
  value,
  onValueChange,
  some = selectedWords,
  clearLabel,
  className,
  ...props
}: Omit<React.ComponentProps<typeof DropdownMenuContent>, "children"> & {
  label: string
  /** At the top of the menu, for what the label leaves open: "Month it was updated". */
  heading?: string
  icon?: React.ReactNode
  options: FilterOption<Value>[]
  value: Value[]
  onValueChange: (value: Value[]) => void
  /** Said in place of the names when more than two are ticked. */
  some?: (count: number) => string
  /** What takes it off again: the last row of the menu, and what the cross is called. */
  clearLabel?: string
}) {
  const names = options.filter((option) => value.includes(option.value)).map((option) => option.label)
  const on = names.length > 0
  const clear = clearLabel ?? `Clear ${label}`
  const groups = [...new Set(options.map(({ group }) => group))]

  return (
    <span data-slot="filter-menu" className={cn("relative inline-flex max-w-full shrink-0", className)}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className={cn("max-w-full", on && [appliedLook, "pr-8 pointer-coarse:pr-10"])}>
            {icon && !on && (
              <span data-icon="inline-start" className="flex text-icon">
                {icon}
              </span>
            )}
            <span className={cn(on && "font-normal")}>{label}</span>
            {on ? (
              <>
                <span aria-hidden className="-mx-0.5 font-normal">
                  ·
                </span>
                <span className="max-w-52 truncate text-link">
                  {names.length > 2 ? some(names.length) : names.join(", ")}
                </span>
              </>
            ) : (
              <AltArrowDownIcon
                data-icon="inline-end"
                className="size-3.5 text-icon transition-[rotate] duration-(--press-dur) ease-smooth-out group-data-[state=open]/button:rotate-180 motion-reduce:transition-none"
              />
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          collisionPadding={8}
          className="w-auto max-w-[calc(100vw-1rem)] min-w-60 p-1.5"
          {...props}
        >
          {heading && <DropdownMenuLabel className="px-2.5">{heading}</DropdownMenuLabel>}
          {groups.map((group) => (
            <DropdownMenuGroup key={group ?? ""} aria-label={group}>
              {group && groups.length > 1 && <DropdownMenuLabel className="px-2.5">{group}</DropdownMenuLabel>}
              {options
                .filter((option) => option.group === group)
                .map((option) => (
                  <DropdownMenuCheckboxItem
                    key={option.value}
                    checked={value.includes(option.value)}
                    className={cn("min-h-9 gap-2.5 px-2.5", option.about && "py-1.5")}
                    // It stays open, so several can be ticked in a row.
                    onSelect={(event) => event.preventDefault()}
                    onCheckedChange={(checked) =>
                      onValueChange(checked ? [...value, option.value] : value.filter((other) => other !== option.value))
                    }
                  >
                    {option.icon}
                    <span className={cn("min-w-0 flex-1", option.count === 0 && "text-muted-foreground")}>
                      {option.label}
                      {option.note && <span className="pl-1.5 text-xs text-muted-foreground">{option.note}</span>}
                      {option.about && <span className="block text-xs text-muted-foreground">{option.about}</span>}
                    </span>
                    {option.count !== undefined && (
                      <span className="pl-6 text-xs text-muted-foreground tabular-nums">{option.count}</span>
                    )}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuGroup>
          ))}
          {on && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="min-h-9 px-2.5 text-link focus:text-link"
                onSelect={(event) => {
                  event.preventDefault()
                  onValueChange([])
                }}
              >
                {clear}
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      {on && (
        <button
          type="button"
          onClick={() => onValueChange([])}
          className="absolute inset-y-0 right-1 my-auto grid size-6 place-items-center rounded-full text-link hover:bg-[color-mix(in_oklab,currentColor_14%,transparent)] pointer-coarse:size-9"
        >
          <CloseIcon aria-hidden className="size-3.5" />
          <span className="sr-only">{clear}</span>
        </button>
      )}
    </span>
  )
}

/** A filter that's only on or off: "Sent by me". */
function FilterToggle({
  pressed,
  onPressedChange,
  count,
  className,
  onClick,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "onChange"> & {
  pressed: boolean
  onPressedChange: (pressed: boolean) => void
  count?: number
}) {
  return (
    <Button
      variant="outline"
      size="sm"
      aria-pressed={pressed}
      onClick={(event) => {
        onClick?.(event)
        onPressedChange(!pressed)
      }}
      className={cn(pressed && [appliedLook, "text-link hover:text-link"], className)}
      {...props}
    >
      {children}
      {count !== undefined && (
        <BadgeCount className={cn(pressed && "bg-primary/12 text-link")}>{count}</BadgeCount>
      )}
    </Button>
  )
}

export { appliedLook, FilterMenu, FilterToggle, type FilterOption }
