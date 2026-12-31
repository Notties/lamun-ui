"use client"

import { UserMenu } from "@/components/arc/user-menu/user-menu"

export default function UserMenuAvatarDemo() {
  return (
    <UserMenu
      user={{ name: "สมชาย ใจดี", email: "somchai@example.com" }}
      align="center"
      showTheme={false}
      defaultStatus="busy"
      onSignOut={() => {}}
    />
  )
}
