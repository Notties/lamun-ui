"use client"

import * as React from "react"

import { NotificationCenter } from "@/components/arc/notification-center/notification-center"

const initial = [
  { id: "1", title: "Deploy finished", time: "2m", tone: "success" as const },
  {
    id: "2",
    title: "Ana commented on Roadmap",
    time: "1h",
    // Without a photo, the avatar is drawn from the name.
    actor: { name: "Ana Silva", photo: "" },
  },
  { id: "3", title: "มีคำขอรออนุมัติ 1 รายการ", time: "3h" },
]

export default function NotificationCenterDemo() {
  const [notifications, setNotifications] = React.useState(initial)

  return (
    <NotificationCenter
      notifications={notifications}
      onDismiss={(item) =>
        setNotifications((all) => all.filter((entry) => entry.id !== item.id))
      }
    />
  )
}
