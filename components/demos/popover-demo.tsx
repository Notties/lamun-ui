import { GlobalIcon } from "@solar-icons/react/linear"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Share</Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <PopoverHeader>
          <PopoverTitle>Share this page</PopoverTitle>
          <PopoverDescription>
            Invite people by email or copy the link.
          </PopoverDescription>
        </PopoverHeader>
        <div className="flex gap-2">
          <Input placeholder="Email or group" aria-label="Email or group" />
          <Button>Invite</Button>
        </div>
        <Separator />
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <GlobalIcon className="size-4 text-icon" />
            Anyone with the link
          </span>
          <Badge variant="info">Can view</Badge>
        </div>
      </PopoverContent>
    </Popover>
  )
}
