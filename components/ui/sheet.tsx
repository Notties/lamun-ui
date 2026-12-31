"use client"

import * as React from "react"
import { cn } from "cn"
import { Dialog as SheetPrimitive } from "radix-ui"
import { CloseIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { staysForToasts } from "@/lib/over-dialog"

function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-overlay ease-(--panel-ease) data-open:animate-in data-open:fade-in-0 data-open:animation-duration-(--panel-open-dur) data-closed:animate-out data-closed:fade-out-0 data-closed:animation-duration-(--panel-close-dur) motion-reduce:animate-none!",
        className
      )}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  closeLabel = "Close",
  onInteractOutside,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
  /** What the button in the corner is called, for other languages. */
  closeLabel?: string
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "fixed z-50 flex flex-col gap-4 overflow-hidden bg-popover bg-clip-padding text-sm text-popover-foreground shadow-dialog data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=left]:rounded-r-2xl data-[side=right]:rounded-l-2xl data-[side=top]:rounded-b-2xl data-[side=bottom]:rounded-t-2xl data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm ease-(--panel-ease) data-open:animate-in data-open:data-[side=bottom]:slide-in-from-bottom-(length:--panel-translate-y) data-open:data-[side=left]:slide-in-from-left-(length:--panel-translate-y) data-open:data-[side=right]:slide-in-from-right-(length:--panel-translate-y) data-open:data-[side=top]:slide-in-from-top-(length:--panel-translate-y) data-open:animation-duration-(--panel-open-dur) data-closed:animate-out data-closed:data-[side=bottom]:slide-out-to-bottom-(length:--panel-translate-y) data-closed:data-[side=left]:slide-out-to-left-(length:--panel-translate-y) data-closed:data-[side=right]:slide-out-to-right-(length:--panel-translate-y) data-closed:data-[side=top]:slide-out-to-top-(length:--panel-translate-y) data-closed:animation-duration-(--panel-close-dur) motion-reduce:animate-none!",
          className
        )}
        onInteractOutside={staysForToasts(onInteractOutside)}
        {...props}
      >
        <div className="flex min-h-0 flex-1 flex-col gap-[inherit] pop-inside">
          {children}
          {showCloseButton && (
            <SheetPrimitive.Close data-slot="sheet-close" asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                className="absolute top-3 right-3 text-icon hover:text-foreground"
              >
                <CloseIcon />
                <span className="sr-only">{closeLabel}</span>
              </Button>
            </SheetPrimitive.Close>
          )}
        </div>
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

/** The title and what it's about. An `IconTile` before them stands beside both. */
function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn(
        "flex flex-col gap-1 p-5 has-data-[slot=icon-tile]:grid has-data-[slot=icon-tile]:grid-cols-[auto_minmax(0,1fr)] has-data-[slot=icon-tile]:items-center has-data-[slot=icon-tile]:gap-x-3 has-data-[slot=icon-tile]:gap-y-0 has-data-[slot=icon-tile]:pr-12 [&:has([data-slot=sheet-description])>[data-slot=icon-tile]]:row-span-2",
        className
      )}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-5", className)}
      {...props}
    />
  )
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "text-lead font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
