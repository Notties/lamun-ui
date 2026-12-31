"use client"

import { SettingsIcon } from "@solar-icons/react/linear"

import { UserMenu } from "@/components/arc/user-menu/user-menu"

export default function UserMenuSidebarDemo() {
  return (
    <div className="flex h-56 w-52 flex-col justify-between rounded-lg bg-sidebar p-2 text-sm ring-1 ring-sidebar-border">
      <nav className="flex flex-col gap-0.5 *:rounded-(--radius-row) *:px-2 *:py-1.5">
        <a href="#orders" className="bg-sidebar-accent font-medium">
          Orders
        </a>
        <a href="#stock" className="text-muted-foreground hover:bg-sidebar-accent">
          Stock
        </a>
        <a href="#people" className="text-muted-foreground hover:bg-sidebar-accent">
          Customers
        </a>
      </nav>
      <UserMenu
        user={{ name: "Anong Suk", email: "anong@example.com", plan: "Owner" }}
        showName
        showTheme={false}
        align="start"
        items={[{ label: "Settings", icon: <SettingsIcon className="size-4" /> }]}
        onSignOut={() => {}}
      />
    </div>
  )
}
