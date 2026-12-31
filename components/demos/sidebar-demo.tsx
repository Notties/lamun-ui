import {
  AddIcon,
  AltArrowDownIcon,
  CalendarIcon,
  FileTextIcon,
  HomeIcon,
  InboxIcon,
  SettingsIcon,
} from "@solar-icons/react/linear"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"

const pages = ["Product roadmap", "Meeting notes", "บันทึกประจำวัน", "Reading list"]

export default function SidebarDemo() {
  return (
    <SidebarProvider className="min-h-0 w-auto">
      <Sidebar
        collapsible="none"
        className="h-[440px] overflow-hidden rounded-lg ring-1 ring-sidebar-border"
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton className="text-foreground">
                <Avatar size="xs" className="rounded-sm">
                  <AvatarFallback className="bg-tag-orange text-tag-orange-foreground">
                    A
                  </AvatarFallback>
                </Avatar>
                <span>Acme</span>
                <AltArrowDownIcon className="ml-auto size-3" />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <SidebarInput placeholder="Search or ask" aria-label="Search" />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive>
                  <HomeIcon />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>3</SidebarMenuBadge>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <CalendarIcon />
                  <span>Calendar</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>
                  <Badge variant="info">New</Badge>
                </SidebarMenuBadge>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Private</SidebarGroupLabel>
            <SidebarGroupAction aria-label="Add a page">
              <AddIcon />
            </SidebarGroupAction>
            <SidebarMenu>
              {pages.map((page) => (
                <SidebarMenuItem key={page}>
                  <SidebarMenuButton>
                    <FileTextIcon />
                    <span>{page}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <SettingsIcon />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}
