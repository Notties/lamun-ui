import { FollowButton } from "@/components/beui/follow-button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const people = [
  { name: "Mali Srisuk", role: "Purchasing", following: true },
  { name: "Ken Watanabe", role: "Warehouse", following: false },
]

export default function FollowButtonPeopleDemo() {
  return (
    <ul className="w-full max-w-sm rounded-lg border bg-card px-4">
      {people.map(({ name, role, following }) => (
        <li key={name} className="flex h-16 items-center gap-3 border-b text-sm last:border-0">
          <Avatar>
            <AvatarFallback>{name[0]}</AvatarFallback>
          </Avatar>
          <span className="min-w-0 flex-1">
            <span className="block truncate font-medium">{name}</span>
            <span className="block text-xs text-muted-foreground">{role}</span>
          </span>
          <FollowButton name={name} defaultFollowing={following} />
        </li>
      ))}
    </ul>
  )
}
