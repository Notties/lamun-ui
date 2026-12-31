import { AvatarGroup } from "@/components/arc/avatar-group/avatar-group"

const team = [
  { name: "Maya Chen" },
  { name: "Leo Park", status: "online" as const },
  { name: "Sara Ruiz", status: "offline" as const },
]

export default function AvatarGroupSizesDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <AvatarGroup size="sm" members={team} />
      <AvatarGroup size="md" members={team} />
      <AvatarGroup size="lg" members={team} />
    </div>
  )
}
