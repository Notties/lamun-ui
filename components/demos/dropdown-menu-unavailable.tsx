import { MenuDotsIcon } from "@solar-icons/react/bold"
import {
  PrinterIcon,
  TrashBinTrashIcon,
  UndoLeftRoundIcon,
} from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function DropdownMenuUnavailableDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Order actions">
          <MenuDotsIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-60">
        <DropdownMenuItem>
          <PrinterIcon />
          Print the receipt
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <UndoLeftRoundIcon />
          Refund<span className="ml-auto text-xs">Not paid yet</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <TrashBinTrashIcon />
          Cancel the order
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
