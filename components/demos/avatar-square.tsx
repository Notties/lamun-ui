import { ShopIcon } from "@solar-icons/react/linear"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function AvatarSquareDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar className="rounded-sm">
        <AvatarFallback className="bg-tag-blue text-tag-blue-foreground">
          A
        </AvatarFallback>
      </Avatar>
      <Avatar size="lg" className="rounded-(--radius-row)">
        <AvatarFallback className="bg-tag-green text-tag-green-foreground">
          NW
        </AvatarFallback>
      </Avatar>
      <Avatar size="lg" className="rounded-(--radius-row)">
        <AvatarFallback>
          <ShopIcon className="size-5 text-icon" />
        </AvatarFallback>
      </Avatar>
    </div>
  )
}
