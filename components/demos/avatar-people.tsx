import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const people = ["Maya Chen", "Leo Park", "Sara Ruiz", "Tom Baker", "Anong Suk"]
const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")

export default function AvatarPeopleDemo() {
  return (
    <Popover>
      <PopoverTrigger
        className="rounded-full"
        aria-label={`${people.length} people have access`}
      >
        <AvatarGroup>
          {people.slice(0, 3).map((name) => (
            <Avatar key={name}>
              <AvatarFallback>{initials(name)}</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount>+{people.length - 3}</AvatarGroupCount>
        </AvatarGroup>
      </PopoverTrigger>
      <PopoverContent className="w-56 gap-2 p-3">
        {people.map((name) => (
          <div key={name} className="flex items-center gap-2">
            <Avatar size="sm">
              <AvatarFallback>{initials(name)}</AvatarFallback>
            </Avatar>
            {name}
          </div>
        ))}
      </PopoverContent>
    </Popover>
  )
}
