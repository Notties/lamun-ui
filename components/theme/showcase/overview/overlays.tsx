import { cn } from "cn"
import type { Icon as IconComponent } from "@solar-icons/react/lib/types"
import {
  AddIcon,
  AltArrowRightIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  FileTextIcon,
  GlobalIcon,
  InfoCircleIcon,
  LinkIcon,
  LoaderIcon,
  LockIcon,
  MagnifierIcon,
  SettingsIcon,
  StarIcon,
  TrashBinTrashIcon,
} from "@solar-icons/react/linear"

import type { OverviewContent } from "@/components/theme/showcase/overview/cell"
import {
  TryAlertDialog,
  TryCommand,
  TryDialog,
  TryDropdownMenu,
  TryPopover,
  TrySheet,
  TryToasts,
  TryTooltip,
} from "@/components/theme/showcase/overview/try-it"
import {
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { DialogFooter, DialogHeader } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { KbdGroup } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import {
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
} from "@/components/ui/popover"
import { SheetFooter, SheetHeader } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"

// Dialogs, menus, popovers, tooltips, sheets, toasts and the command palette
// are static copies of their classes, already open, so all of them show at
// once. Each card's Try it opens the real component (try-it.tsx).

/** The dimmed page behind a modal layer. */
function Backdrop({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-lg p-4">
      <div className="absolute inset-0 bg-overlay" aria-hidden="true" />
      <div className="relative">{children}</div>
    </div>
  )
}

function CloseButton() {
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className="absolute top-3 right-3 text-icon hover:text-foreground"
    >
      <CloseIcon />
      <span className="sr-only">Close</span>
    </Button>
  )
}

function MenuRow({
  icon: Icon,
  shortcut,
  checked,
  submenu = false,
  focused = false,
  destructive = false,
  disabled = false,
  children,
}: {
  icon?: IconComponent
  shortcut?: string
  /** A checkbox item; true shows the check. */
  checked?: boolean
  submenu?: boolean
  focused?: boolean
  destructive?: boolean
  disabled?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "relative flex h-7.5 items-center gap-2 rounded-(--radius-item) px-2",
        checked !== undefined && "pr-8",
        focused && "bg-accent text-accent-foreground",
        destructive && "text-destructive [&_svg]:text-current",
        disabled && "opacity-40"
      )}
    >
      {Icon && <Icon className={cn("size-4 shrink-0", !destructive && "text-muted-foreground")} />}
      {children}
      {shortcut && (
        <span className="ml-auto text-xs text-muted-foreground">{shortcut}</span>
      )}
      {submenu && <AltArrowRightIcon className="ml-auto size-3 text-icon" />}
      {checked && <CheckIcon className="absolute right-2 size-4" />}
    </div>
  )
}

function CommandRow({
  icon: Icon,
  shortcut,
  selected = false,
  children,
}: {
  icon: IconComponent
  shortcut?: string
  selected?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex min-h-9 items-center gap-2.5 rounded-(--radius-item) px-2.5 py-1",
        selected && "bg-info text-info-foreground [&_svg]:text-info-foreground"
      )}
    >
      <Icon className="size-4 shrink-0 text-icon" />
      {children}
      {shortcut && (
        <span className="ml-auto text-xs text-muted-foreground">{shortcut}</span>
      )}
    </div>
  )
}

function Toast({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode
  title: string
  description?: string
  action?: string
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-popover py-3 pr-3 pl-4 text-sm text-popover-foreground shadow-popover">
      <span className="flex h-5 shrink-0 items-center">{icon}</span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="font-medium">{title}</span>
        {description && <span className="text-muted-foreground">{description}</span>}
      </div>
      {action && (
        <span className="-my-1.5 flex h-8 shrink-0 items-center rounded-md border border-control bg-card px-3 font-medium text-foreground">
          {action}
        </span>
      )}
      <span className="flex h-5 shrink-0 items-center px-1 text-soft-foreground">
        <CloseIcon className="size-4" />
      </span>
    </div>
  )
}

export const overlayCells: Record<string, OverviewContent> = {
  dialog: {
    content: (
      <>
        <Backdrop>
          <div className="relative grid gap-4 rounded-2xl bg-popover p-6 text-sm text-popover-foreground shadow-dialog">
            <DialogHeader>
              <p className="text-lead leading-snug font-medium">
                Rename page
              </p>
              <p className="text-muted-foreground">Any name works, emoji included.</p>
            </DialogHeader>
            <Input defaultValue="Product roadmap" aria-label="Page name" />
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button>Save</Button>
            </DialogFooter>
            <CloseButton />
          </div>
        </Backdrop>
        <TryDialog />
      </>
    ),
  },
  "alert-dialog": {
    content: (
      <>
        <Backdrop>
          <div
            data-size="default"
            className="group/alert-dialog-content grid gap-4 rounded-2xl bg-popover p-6 text-popover-foreground shadow-dialog"
          >
            <AlertDialogHeader>
              <AlertDialogMedia>
                <TrashBinTrashIcon />
              </AlertDialogMedia>
              <p className="text-lead leading-snug font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2">
                Delete this page?
              </p>
              <p className="text-sm text-balance text-muted-foreground md:text-pretty">
                You can restore it from Trash for 30 days.
              </p>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button variant="destructive">Delete</Button>
            </AlertDialogFooter>
          </div>
        </Backdrop>
        <TryAlertDialog />
      </>
    ),
  },
  "dropdown-menu": {
    content: (
      <>
        <div className="w-full max-w-60 rounded-xl bg-popover p-1 text-sm text-popover-foreground shadow-popover">
          <p className="px-2 pt-1.5 pb-1 text-xs font-medium text-muted-foreground">
            Page
          </p>
          <MenuRow icon={StarIcon}>Add to Favorites</MenuRow>
          <MenuRow icon={LinkIcon} shortcut="Alt+Shift+L" focused>
            Copy link
          </MenuRow>
          <MenuRow icon={CopyIcon} shortcut="Ctrl+D">
            Duplicate
          </MenuRow>
          <MenuRow icon={FileTextIcon} submenu>
            Move to
          </MenuRow>
          <div className="mx-1 my-1 h-px bg-border" />
          <MenuRow checked>Full width</MenuRow>
          <MenuRow checked={false}>Small text</MenuRow>
          <div className="mx-1 my-1 h-px bg-border" />
          <MenuRow icon={LockIcon} disabled>
            Lock page
          </MenuRow>
          <MenuRow icon={TrashBinTrashIcon} destructive>
            Move to Trash
          </MenuRow>
        </div>
        <TryDropdownMenu />
      </>
    ),
  },
  popover: {
    content: (
      <>
        <div className="flex w-full max-w-72 flex-col gap-2.5 rounded-xl bg-popover p-4 text-sm text-popover-foreground shadow-popover">
          <PopoverHeader>
            <PopoverTitle>Share this page</PopoverTitle>
            <PopoverDescription>Invite people by email or copy the link.</PopoverDescription>
          </PopoverHeader>
          <div className="flex gap-2">
            <Input placeholder="Email" aria-label="Email" />
            <Button>Invite</Button>
          </div>
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <GlobalIcon className="size-4 text-icon" />
            Anyone with the link can view
          </p>
        </div>
        <TryPopover />
      </>
    ),
  },
  tooltip: {
    content: (
      <>
        <div className="flex flex-col items-start gap-4">
          <div className="flex flex-col items-center gap-1.5">
            <Button variant="outline" size="icon" aria-label="New page">
              <AddIcon />
            </Button>
            <span
              data-slot="tooltip-content"
              className="inline-flex w-fit items-center gap-1.5 rounded-[min(var(--radius-md),12px)] bg-foreground px-3 py-1.5 text-xs text-background shadow-popover has-data-[slot=kbd]:pr-1.5"
            >
              New page
              <KbdGroup keys={["mod", "N"]} />
            </span>
          </div>
          <span
            data-slot="tooltip-content"
            className="inline-flex w-fit max-w-xs items-center rounded-[min(var(--radius-md),12px)] bg-foreground px-3 py-1.5 text-xs text-background shadow-popover"
          >
            Edited by Alex Lee
          </span>
        </div>
        <TryTooltip />
      </>
    ),
  },
  // A static copy too: cmdk scrolls its selected item into view when it
  // mounts, which scrolled the whole page down to this card.
  command: {
    content: (
      <>
        <div className="flex flex-col overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-popover">
          <div className="flex h-12 items-center gap-2.5 border-b px-4">
            <MagnifierIcon className="size-4.5 shrink-0 text-icon" />
            <span className="text-base text-muted-foreground">Search or jump to…</span>
          </div>
          <div className="p-1 text-sm">
            <p className="px-2 pt-2 pb-1 text-xs font-medium text-muted-foreground">
              Recent
            </p>
            <CommandRow icon={FileTextIcon} selected>
              Product roadmap
            </CommandRow>
            <CommandRow icon={FileTextIcon}>Meeting notes</CommandRow>
            <div className="mx-2 my-1 h-px bg-border" />
            <p className="px-2 pt-2 pb-1 text-xs font-medium text-muted-foreground">
              Actions
            </p>
            <CommandRow icon={AddIcon} shortcut="Ctrl+N">
              New page
            </CommandRow>
            <CommandRow icon={SettingsIcon} shortcut="Ctrl+,">
              Settings
            </CommandRow>
          </div>
        </div>
        <TryCommand />
      </>
    ),
  },
  sheet: {
    content: (
      <>
        {/* The overlay sits beside the panel, not under it: two layers clipped
            by the same rounded corner leave a gray seam. */}
        <div className="flex h-64 overflow-hidden rounded-lg">
          <div className="flex-1 bg-overlay" aria-hidden="true" />
          <div className="relative flex w-3/4 flex-col rounded-l-2xl bg-popover text-sm text-popover-foreground shadow-dialog">
            <SheetHeader className="pr-10">
              <p className="text-lead font-medium text-foreground">
                Page settings
              </p>
              <p className="text-muted-foreground">Changes save automatically.</p>
            </SheetHeader>
            <div className="flex flex-col gap-3 px-5">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="ov-sheet-width" className="font-normal">
                  Full width
                </Label>
                <Switch id="ov-sheet-width" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="ov-sheet-text" className="font-normal">
                  Small text
                </Label>
                <Switch id="ov-sheet-text" defaultChecked />
              </div>
            </div>
            <SheetFooter>
              <Button>Done</Button>
            </SheetFooter>
            <CloseButton />
          </div>
        </div>
        <TrySheet />
      </>
    ),
  },
  sonner: {
    content: (
      <>
        <Toast
          icon={<CheckIcon className="size-4.5 text-success-foreground" />}
          title="Link copied to clipboard"
        />
        <Toast
          icon={<InfoCircleIcon className="size-4.5 text-info-foreground" />}
          title="3 new comments"
          action="Open"
        />
        <Toast
          icon={<CloseIcon className="size-4.5 text-destructive" />}
          title="Couldn't publish"
          description="Check your connection and try again."
        />
        <Toast
          icon={<LoaderIcon className="size-4.5 animate-spin text-icon" />}
          title="Uploading 3 files…"
        />
        <TryToasts />
      </>
    ),
  },
}
