"use client"

import * as React from "react"

import {
  PresenceDot,
  UserMenu,
  type UserStatus,
} from "@/components/arc/user-menu/user-menu"

export default function UserMenuStatusDemo() {
  const [status, setStatus] = React.useState<UserStatus>("busy")

  return (
    <div className="flex items-center gap-4">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <PresenceDot status={status} />
        Others see you as {status}
      </p>
      <UserMenu
        user={{ name: "Maya Chen", email: "maya@example.com" }}
        showTheme={false}
        status={status}
        onStatusChange={setStatus}
        onSignOut={() => {}}
      />
    </div>
  )
}
