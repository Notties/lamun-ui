"use client"

import * as React from "react"
import {
  AddIcon,
  BoxIcon,
  CartIcon,
  CheckSquareIcon,
  ClockCircleIcon,
  HomeIcon,
  InboxIcon,
  MapIcon,
  PinIcon,
  TagIcon,
} from "@solar-icons/react/linear"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarSection,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const main = [
  { title: "Today", icon: HomeIcon },
  { title: "Approvals", icon: CheckSquareIcon, count: 3 },
  { title: "Inbox", icon: InboxIcon },
]

const waiting = [
  { name: "Maya", what: "2 h left" },
  { name: "Leo", what: "By 13:30" },
]

const shortcuts = [
  { title: "Shelf labels", icon: TagIcon },
  { title: "Delivery areas", icon: MapIcon },
]

const areas = [
  { title: "Sales", icon: CartIcon, pages: ["Orders", "Quotes", "Returns"] },
  { title: "Stock", icon: BoxIcon, pages: ["Products", "Counts", "Transfers"] },
]

export default function SidebarAppDemo() {
  const [current, setCurrent] = React.useState("Approvals")

  return (
    // transform-gpu makes the sidebar's fixed position relative to the frame
    // instead of the screen.
    <div className="relative h-[520px] w-full transform-gpu overflow-hidden rounded-lg ring-1 ring-border">
      <SidebarProvider keyboardShortcut={false} className="h-full min-h-0">
        <Sidebar look="app" collapsible="icon" className="h-full">
          {/* As tall as the page's header beside it. */}
          <SidebarHeader className="h-14 justify-center">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Acme Supply" className="px-2.5 font-medium text-foreground">
                  <Avatar size="xs" className="rounded-sm">
                    <AvatarFallback className="bg-tag-orange text-tag-orange-foreground">A</AvatarFallback>
                  </Avatar>
                  <span>Acme Supply</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup className="pt-0">
              <SidebarMenu>
                {main.map((page) => (
                  <SidebarMenuItem key={page.title}>
                    <SidebarMenuButton
                      tooltip={page.title}
                      isActive={page.title === current}
                      onClick={() => setCurrent(page.title)}
                    >
                      <page.icon />
                      <span>{page.title}</span>
                    </SidebarMenuButton>
                    {page.count && <SidebarMenuBadge>{page.count}</SidebarMenuBadge>}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>

            <SidebarGroup railLine>
              <SidebarSection title="Waiting for you" icon={<ClockCircleIcon />}>
                <SidebarMenu className="pt-px">
                  {waiting.map(({ name, what }) => (
                    <SidebarMenuItem key={name}>
                      {/* 20px faces, so the names line up with the words above. */}
                      <SidebarMenuButton className="gap-2 pl-2.5" onClick={() => setCurrent("Approvals")}>
                        <Avatar size="xs">
                          <AvatarFallback>{name[0]}</AvatarFallback>
                        </Avatar>
                        <span className="flex-1">{name}</span>
                        <span className="text-xs text-muted-foreground">{what}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarSection>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarSection
                title="Shortcuts"
                icon={<PinIcon />}
                isActive={shortcuts.some((page) => page.title === current)}
                action={
                  <SidebarGroupAction aria-label="Add a shortcut">
                    <AddIcon />
                  </SidebarGroupAction>
                }
              >
                <SidebarMenu className="pt-px">
                  {shortcuts.map((page) => (
                    <SidebarMenuItem key={page.title}>
                      <SidebarMenuButton
                        isActive={page.title === current}
                        onClick={() => setCurrent(page.title)}
                      >
                        <page.icon />
                        <span>{page.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarSection>
            </SidebarGroup>

            <SidebarGroup className="gap-px">
              {areas.map((area) => (
                // Folders of pages look like the rows above them.
                <SidebarSection
                  key={area.title}
                  variant="row"
                  title={area.title}
                  icon={<area.icon />}
                  isActive={area.pages.includes(current)}
                  defaultOpen={false}
                >
                  <SidebarMenuSub>
                    {area.pages.map((page) => (
                      <SidebarMenuSubItem key={page}>
                        <SidebarMenuSubButton asChild isActive={page === current}>
                          <button type="button" className="w-full" onClick={() => setCurrent(page)}>
                            {page}
                          </button>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </SidebarSection>
              ))}
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Sara Lind" className="gap-2 px-2.5">
                  <Avatar size="xs">
                    <AvatarFallback>S</AvatarFallback>
                  </Avatar>
                  <span>Sara Lind</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset asChild>
          <div>
            <div className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
              <SidebarTrigger />
              <p className="truncate text-lead font-medium">{current}</p>
            </div>
            <p className="p-6 text-sm text-pretty text-muted-foreground">
              Fold a section by its heading, then the whole sidebar with the button. Down to its icons,
              a section opens beside its own.
            </p>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
