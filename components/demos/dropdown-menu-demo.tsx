import { MenuDotsIcon } from "@solar-icons/react/bold"
import {
  ArrowRightUpIcon,
  CopyIcon,
  LinkIcon,
  PenIcon,
  StarIcon,
  TrashBinTrashIcon,
} from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Page actions"
          className="text-icon"
        >
          <MenuDotsIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel>Page</DropdownMenuLabel>
        <DropdownMenuGroup>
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
          <DropdownMenuItem>
            <PenIcon />
            Rename
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <ArrowRightUpIcon />
            Move to
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Private</DropdownMenuItem>
            <DropdownMenuItem>Shared</DropdownMenuItem>
            <DropdownMenuItem>Team space</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <TrashBinTrashIcon />
          Move to Trash
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
