import { AvatarGroup } from "@/components/arc/avatar-group/avatar-group"

const first = ["Maya Chen", "Leo Park", "สมชาย ใจดี", "Sara Ruiz", "Tom Hale"]
const team = [
  ...first.map((name) => ({ name })),
  ...Array.from({ length: 19 }, (_, index) => ({ name: `Member ${index + 6}` })),
]

export default function AvatarGroupManyDemo() {
  return (
    <div className="flex items-center gap-4">
      <AvatarGroup members={team} max={5} label="Everyone in the sales team" />
      <p className="text-sm text-muted-foreground">24 people in Sales</p>
    </div>
  )
}
