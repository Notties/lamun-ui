import { LockToggle } from "@/components/beui/lock-toggle"

export default function LockToggleDemo() {
  return (
    <div className="flex items-center gap-3">
      <LockToggle />
      <LockToggle showLabel={false} defaultLocked={false} />
    </div>
  )
}
