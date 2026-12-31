"use client"

import * as React from "react"
import {
  AddIcon,
  CopyIcon,
  FileTextIcon,
  GlobalIcon,
  LinkIcon,
  LockIcon,
  PlayIcon,
  SettingsIcon,
  StarIcon,
  TrashBinTrashIcon,
} from "@solar-icons/react/linear"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { KbdGroup } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// The real overlays behind the overview's static copies. Each opens with the
// live theme, so its motion, focus and placement show too.

function TryButton(props: React.ComponentProps<typeof Button>) {
  return (
    <Button data-try-it variant="outline" size="sm" className="w-fit" {...props}>
      <PlayIcon data-icon="inline-start" />
      Try it
    </Button>
  )
}

function TryDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <TryButton />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename page</DialogTitle>
          <DialogDescription>Any name works, emoji included.</DialogDescription>
        </DialogHeader>
        <Input defaultValue="Product roadmap" aria-label="Page name" />
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Save</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function TryAlertDialog() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <TryButton />
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <TrashBinTrashIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete this page?</AlertDialogTitle>
          <AlertDialogDescription>
            You can restore it from Trash for 30 days.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

function TryDropdownMenu() {
  const [fullWidth, setFullWidth] = React.useState(true)
  const [smallText, setSmallText] = React.useState(false)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <TryButton />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-60">
        <DropdownMenuLabel>Page</DropdownMenuLabel>
        <DropdownMenuItem>
          <StarIcon />
          Add to Favorites
        </DropdownMenuItem>
        <DropdownMenuItem>
          <LinkIcon />
          Copy link
          <DropdownMenuShortcut>Alt+Shift+L</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CopyIcon />
          Duplicate
          <DropdownMenuShortcut>Ctrl+D</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <FileTextIcon />
            Move to
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Projects</DropdownMenuItem>
            <DropdownMenuItem>Archive</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={fullWidth} onCheckedChange={setFullWidth}>
          Full width
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={smallText} onCheckedChange={setSmallText}>
          Small text
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled>
          <LockIcon />
          Lock page
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive">
          <TrashBinTrashIcon />
          Move to Trash
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function TryPopover() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <TryButton />
      </PopoverTrigger>
      <PopoverContent align="start">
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
      </PopoverContent>
    </Popover>
  )
}

function TryTooltip() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <TryButton />
      </TooltipTrigger>
      <TooltipContent>
        New page
        <KbdGroup keys={["mod", "N"]} />
      </TooltipContent>
    </Tooltip>
  )
}

function TryCommand() {
  const [open, setOpen] = React.useState(false)
  const buttonRef = React.useRef<HTMLButtonElement>(null)

  // CommandDialog has no trigger for Radix to return focus to, so the button
  // takes it back once the palette closes.
  const changeOpen = (next: boolean) => {
    setOpen(next)
    if (!next) {
      requestAnimationFrame(() => buttonRef.current?.focus())
    }
  }
  const close = () => changeOpen(false)

  return (
    <>
      <TryButton ref={buttonRef} onClick={() => setOpen(true)} />
      <CommandDialog
        open={open}
        onOpenChange={changeOpen}
        title="Command palette"
        description="Search or jump to a page."
      >
        <Command>
          <CommandInput placeholder="Search or jump to…" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Recent">
              <CommandItem onSelect={close}>
                <FileTextIcon />
                Product roadmap
              </CommandItem>
              <CommandItem onSelect={close}>
                <FileTextIcon />
                Meeting notes
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Actions">
              <CommandItem onSelect={close}>
                <AddIcon />
                New page
                <CommandShortcut>Ctrl+N</CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={close}>
                <SettingsIcon />
                Settings
                <CommandShortcut>Ctrl+,</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

function TrySheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <TryButton />
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Page settings</SheetTitle>
          <SheetDescription>Changes save automatically.</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-3 px-4">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="try-sheet-width" className="font-normal">
              Full width
            </Label>
            <Switch id="try-sheet-width" />
          </div>
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="try-sheet-text" className="font-normal">
              Small text
            </Label>
            <Switch id="try-sheet-text" defaultChecked />
          </div>
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button>Done</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function TryToasts() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => toast.success("Link copied to clipboard")}
      >
        Success
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast.undo("Page moved to Archive", {
            undone: "Page restored",
            onUndo: () => {},
          })
        }
      >
        With Undo
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast.error("Couldn't publish", {
            description: "Check your connection and try again.",
          })
        }
      >
        Error
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
            loading: "Uploading 3 files…",
            success: "3 files uploaded",
            error: "Upload failed",
          })
        }
      >
        Loading
      </Button>
    </div>
  )
}

export {
  TryAlertDialog,
  TryCommand,
  TryDialog,
  TryDropdownMenu,
  TryPopover,
  TrySheet,
  TryToasts,
  TryTooltip,
}
