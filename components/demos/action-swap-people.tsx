"use client"

import { ActionSwap } from "@/components/arc/action-swap/action-swap"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const people = ["Maya Chen", "Leo Park", "Sara Ruiz"]
const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 900))

export default function ActionSwapPeopleDemo() {
  return (
    <ul className="w-full max-w-sm divide-y rounded-lg bg-card ring-1 ring-border">
      {people.map((name) => (
        <li key={name} className="flex items-center gap-3 px-4 py-2.5 text-sm">
          <Avatar size="sm">
            <AvatarFallback>{name[0]}</AvatarFallback>
          </Avatar>
          <span className="flex-1">{name}</span>
          <ActionSwap
            size="sm"
            states={[
              { id: "idle", label: "Nudge" },
              {
                id: "sent",
                label: "Nudged",
                tone: "success",
                pendingLabel: "Nudging",
                holdFor: 2500,
              },
            ]}
            onAction={(next) => (next.id === "sent" ? wait() : undefined)}
          />
        </li>
      ))}
    </ul>
  )
}
