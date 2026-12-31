"use client"

import * as React from "react"
import {
  AddIcon,
  AltArrowDownIcon,
  AltArrowUpIcon,
  BellIcon,
  DownloadMinimalisticIcon,
  HelpIcon,
  HomeIcon,
  InboxIcon,
  LogoutIcon,
  MagnifierIcon,
  SettingsIcon,
  TrashBinTrashIcon,
  UserIcon,
} from "@solar-icons/react/linear"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
} from "@/components/ui/sidebar"

const workspaces = [
  {
    id: "acme",
    name: "Acme",
    plan: "Plus · 12 members",
    color: "bg-tag-orange text-tag-orange-foreground",
  },
  {
    id: "globex",
    name: "Globex",
    plan: "Free · 3 members",
    color: "bg-tag-blue text-tag-blue-foreground",
  },
  {
    id: "studio",
    name: "Studio",
    plan: "Free · Only you",
    color: "bg-tag-green text-tag-green-foreground",
  },
]

const links = [
  { title: "Search", icon: MagnifierIcon },
  { title: "Home", icon: HomeIcon },
  { title: "Inbox", icon: InboxIcon },
]

const resources = [
  { title: "Import", icon: DownloadMinimalisticIcon },
  { title: "Trash", icon: TrashBinTrashIcon },
  { title: "Help & support", icon: HelpIcon },
]

export default function SidebarMenusDemo() {
  const [workspaceId, setWorkspaceId] = React.useState("acme")
  const workspace =
    workspaces.find((workspace) => workspace.id === workspaceId) ??
    workspaces[0]

  return (
    <SidebarProvider className="min-h-0 w-auto">
      <Sidebar
        collapsible="none"
        className="h-[440px] overflow-hidden rounded-lg ring-1 ring-sidebar-border"
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton
                    size="lg"
                    className="data-open:bg-sidebar-accent"
                  >
                    <Avatar className="rounded-sm">
                      <AvatarFallback className={workspace.color}>
                        {workspace.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 leading-tight">
                      <span className="truncate font-medium text-foreground">
                        {workspace.name}
                      </span>
                      <span className="truncate text-xs font-normal text-muted-foreground">
                        {workspace.plan}
                      </span>
                    </div>
                    <AltArrowDownIcon className="size-3" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
                >
                  <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
                  <DropdownMenuRadioGroup
                    value={workspaceId}
                    onValueChange={setWorkspaceId}
                  >
                    {workspaces.map((workspace) => (
                      <DropdownMenuRadioItem
                        key={workspace.id}
                        value={workspace.id}
                      >
                        <Avatar size="xs" className="rounded-sm">
                          <AvatarFallback className={workspace.color}>
                            {workspace.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        {workspace.name}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <AddIcon />
                    New workspace
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              {links.map((link) => (
                <SidebarMenuItem key={link.title}>
                  <SidebarMenuButton isActive={link.title === "Home"}>
                    <link.icon />
                    <span>{link.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          {/* Secondary links: smaller rows at the bottom. */}
          <SidebarGroup className="mt-auto">
            <SidebarMenu>
              {resources.map((link) => (
                <SidebarMenuItem key={link.title}>
                  <SidebarMenuButton size="sm">
                    <link.icon className="size-4" />
                    <span>{link.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton
                    size="lg"
                    className="data-open:bg-sidebar-accent"
                  >
                    <Avatar>
                      <AvatarFallback className="bg-tag-purple text-tag-purple-foreground">
                        KL
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 leading-tight">
                      <span className="truncate text-foreground">Kim Lee</span>
                      <span className="truncate text-xs font-normal text-muted-foreground">
                        kim@acme.com
                      </span>
                    </div>
                    <AltArrowUpIcon className="size-3" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  side="top"
                  align="start"
                  className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
                >
                  <DropdownMenuItem>
                    <UserIcon />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <BellIcon />
                    Notifications
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <SettingsIcon />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LogoutIcon />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}
