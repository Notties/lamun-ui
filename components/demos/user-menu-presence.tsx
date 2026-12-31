import { PresenceDot } from "@/components/arc/user-menu/user-menu"

export default function UserMenuPresenceDemo() {
  return (
    <div className="flex items-center gap-6 text-sm">
      {(["available", "busy", "away", "offline"] as const).map((status) => (
        <span key={status} className="flex items-center gap-2 capitalize">
          <PresenceDot status={status} />
          {status}
        </span>
      ))}
    </div>
  )
}
