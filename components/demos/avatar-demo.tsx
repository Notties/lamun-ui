import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar"

export default function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <div className="flex items-center gap-2">
        <Avatar size="xs">
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
        <Avatar size="sm">
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback>AL</AvatarFallback>
          <AvatarBadge className="bg-success-foreground" />
        </Avatar>
      </div>
      <div className="flex items-center gap-2">
        <Avatar size="sm" className="rounded-sm">
          <AvatarFallback className="bg-tag-orange text-tag-orange-foreground">
            A
          </AvatarFallback>
        </Avatar>
        <span className="text-sm font-medium">Acme workspace</span>
      </div>
      <AvatarGroup>
        <Avatar size="sm">
          <AvatarFallback className="bg-tag-blue text-tag-blue-foreground">
            MK
          </AvatarFallback>
        </Avatar>
        <Avatar size="sm">
          <AvatarFallback className="bg-tag-green text-tag-green-foreground">
            JT
          </AvatarFallback>
        </Avatar>
        <Avatar size="sm">
          <AvatarFallback className="bg-tag-purple text-tag-purple-foreground">
            SR
          </AvatarFallback>
        </Avatar>
        <AvatarGroupCount className="text-2xs">+3</AvatarGroupCount>
      </AvatarGroup>
    </div>
  )
}
