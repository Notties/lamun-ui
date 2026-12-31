import { CheckIcon, ClockCircleIcon, LockIcon } from "@solar-icons/react/linear"

import { Badge } from "@/components/ui/badge"

export default function BadgeIconsDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="success">
        <CheckIcon />
        Verified
      </Badge>
      <Badge variant="warning">
        <ClockCircleIcon />
        Due today
      </Badge>
      <Badge variant="outline">
        <LockIcon />
        Private
      </Badge>
      <Badge variant="secondary">12</Badge>
      <Badge variant="solid">99+</Badge>
    </div>
  )
}
