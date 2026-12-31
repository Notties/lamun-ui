"use client"

import * as React from "react"
import {
  CardIcon,
  LogoutIcon,
  SettingsIcon,
  UserCircleIcon,
  VolumeCrossIcon,
  VolumeLoudIcon,
} from "@solar-icons/react/linear"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSwitchItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function DropdownMenuAccountDemo() {
  const [sounds, setSounds] = React.useState(true)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="gap-2 px-2">
          <Avatar size="sm">
            <AvatarFallback>MC</AvatarFallback>
          </Avatar>
          Maya Chen
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-60">
        <div className="px-2 py-1.5 text-sm">
          <p className="font-medium">Maya Chen</p>
          <p className="text-xs text-muted-foreground">maya@acme.example</p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <UserCircleIcon />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <SettingsIcon />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSwitchItem checked={sounds} onCheckedChange={setSounds}>
          {sounds ? <VolumeLoudIcon /> : <VolumeCrossIcon />}
          Sounds
        </DropdownMenuSwitchItem>
        <DropdownMenuItem disabled>
          <CardIcon />
          Billing
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogoutIcon />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
