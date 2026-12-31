import * as React from "react"
import { cn } from "cn"
import { Slot } from "radix-ui"
import { MenuDotsIcon } from "@solar-icons/react/bold"
import { AltArrowRightIcon } from "@solar-icons/react/linear"

function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      className={cn(className)}
      {...props}
    />
  )
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "flex flex-wrap items-center gap-1 text-sm wrap-break-word text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "a"

  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-sm px-1 text-soft-foreground underline decoration-transparent decoration-1 underline-offset-4 transition-[color,text-decoration-color] duration-(--press-dur) hover:text-link-strong hover:decoration-current/45 [&_svg]:size-4 [&_svg]:text-icon",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn(
        "inline-flex h-6 items-center gap-1.5 px-1 font-medium text-foreground [&_svg]:size-4 [&_svg]:text-icon",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("text-faint-foreground [&>svg]:size-3", className)}
      {...props}
    >
      {children ?? <AltArrowRightIcon />}
    </li>
  )
}

function BreadcrumbEllipsis({
  label = "More",
  className,
  ...props
}: React.ComponentProps<"span"> & { label?: string }) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn(
        "flex size-6 items-center justify-center text-icon [&>svg]:size-4",
        className
      )}
      {...props}
    >
      <MenuDotsIcon />
      <span className="sr-only">{label}</span>
    </span>
  )
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}
