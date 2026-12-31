"use client"

import * as React from "react"

import { UserMenu } from "@/components/arc/user-menu/user-menu"
import { Button } from "@/components/ui/button"

export default function UserMenuLeavingDemo() {
  const [out, setOut] = React.useState(false)

  return out ? (
    <Button variant="outline" onClick={() => setOut(false)}>
      Sign in again
    </Button>
  ) : (
    <UserMenu
      user={{ name: "Leo Park", email: "leo@example.com" }}
      showName
      showTheme={false}
      align="center"
      signOutKeys={["Shift", "Q"]}
      onSignOut={async () => {
        // Your request goes here.
        await new Promise((resolve) => setTimeout(resolve, 1200))
        setOut(true)
      }}
    />
  )
}
