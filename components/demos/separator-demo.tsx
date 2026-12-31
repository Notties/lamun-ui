import { Separator } from "@/components/ui/separator"

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-sm">
      <p className="text-sm font-medium">Workspace</p>
      <p className="text-xs text-muted-foreground">
        Settings that apply to everyone.
      </p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-3 text-sm">
        <span>Members</span>
        <Separator orientation="vertical" />
        <span>Guests</span>
        <Separator orientation="vertical" />
        <span>Groups</span>
      </div>
    </div>
  )
}
