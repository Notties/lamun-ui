import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar"

export default function AvatarStatusDemo() {
  return (
    <div className="flex items-center gap-5">
      <Avatar size="sm">
        <AvatarFallback>M</AvatarFallback>
        <AvatarBadge className="bg-success-foreground" />
      </Avatar>
      <Avatar>
        <AvatarFallback>LP</AvatarFallback>
        <AvatarBadge className="bg-warning-foreground" />
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>SR</AvatarFallback>
        <AvatarBadge className="bg-muted-foreground" />
      </Avatar>
    </div>
  )
}
