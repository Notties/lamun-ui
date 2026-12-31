"use client"

import * as React from "react"

import {
  NotificationCenter,
  type NotificationItem,
} from "@/components/arc/notification-center/notification-center"
import { Button } from "@/components/ui/button"

const start: NotificationItem[] = [
  {
    id: "n1",
    title: "New order ORD-1042",
    description: "฿1,284, pays by PromptPay",
    time: "4m",
    tone: "success",
  },
  {
    id: "n2",
    title: "Paper is running low",
    description: "3 reams left at Rama 9",
    time: "1h",
    tone: "warning",
    read: true,
  },
]

export default function NotificationCenterArrivesDemo() {
  const [items, setItems] = React.useState(start)
  const [sent, setSent] = React.useState(0)
  const unread = items.filter((item) => !item.read).length

  const send = () => {
    setSent(sent + 1)
    setItems((all) => [
      {
        id: `new-${sent}`,
        title: `New order ORD-${1043 + sent}`,
        description: "Just now, pays by card",
        time: "now",
        tone: "success",
      },
      ...all,
    ])
  }

  return (
    <div className="flex w-full max-w-md items-center justify-between gap-4 rounded-lg bg-card p-4 ring-1 ring-border">
      <div>
        <p className="text-sm font-medium">{unread} unread</p>
        <Button size="sm" variant="link" className="h-auto p-0" onClick={send}>
          Send one more
        </Button>
      </div>
      <NotificationCenter
        key={sent}
        label="Shop news"
        notifications={items}
        onReadChange={(item, read) =>
          setItems((all) =>
            all.map((entry) => (entry.id === item.id ? { ...entry, read } : entry))
          )
        }
        onDismiss={(item) =>
          setItems((all) => all.filter((entry) => entry.id !== item.id))
        }
      />
    </div>
  )
}
