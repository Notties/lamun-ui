"use client"

import {
  CardIcon,
  SettingsIcon,
  UserCircleIcon,
} from "@solar-icons/react/linear"

import { UserMenu } from "@/components/arc/user-menu/user-menu"

export default function UserMenuDemo() {
  return (
    <UserMenu
      user={{ name: "Alex Lee", email: "alex@example.com", plan: "Pro" }}
      showName
      // The system is light only, so there is no theme to pick.
      showTheme={false}
      items={[
        { label: "Profile", icon: <UserCircleIcon className="size-4" />, onSelect: () => {} },
        { label: "Settings", icon: <SettingsIcon className="size-4" />, onSelect: () => {} },
        { label: "Billing", icon: <CardIcon className="size-4" />, onSelect: () => {} },
      ]}
      onSignOut={() => {}}
    />
  )
}
