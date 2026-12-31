"use client"

import * as React from "react"
import {
  BookIcon,
  HomeIcon,
  InboxIcon,
  MagnifierIcon,
  MapIcon,
  NotebookIcon,
  SettingsIcon,
} from "@solar-icons/react/linear"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Look = "site" | "app"
type Collapsible = "offcanvas" | "icon" | "none"
type Variant = "sidebar" | "floating" | "inset"
type Side = "left" | "right"

const links = [
  { title: "Search", icon: MagnifierIcon },
  { title: "Home", icon: HomeIcon },
  { title: "Inbox", icon: InboxIcon },
]

const pages = [
  { title: "Product roadmap", icon: MapIcon },
  { title: "Meeting notes", icon: NotebookIcon },
  { title: "Reading list", icon: BookIcon },
]

export default function SidebarPlaygroundDemo() {
  const [look, setLook] = React.useState<Look>("site")
  const [collapsible, setCollapsible] = React.useState<Collapsible>("icon")
  const [variant, setVariant] = React.useState<Variant>("sidebar")
  const [side, setSide] = React.useState<Side>("left")

  const sidebar = (
    // h-full instead of the full screen height, to fit the frame.
    <Sidebar
      look={look}
      collapsible={collapsible}
      variant={variant}
      side={side}
      className="h-full"
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Acme" className="text-foreground">
              <Avatar size="xs" className="rounded-sm">
                <AvatarFallback className="bg-tag-orange text-tag-orange-foreground">
                  A
                </AvatarFallback>
              </Avatar>
              <span>Acme</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {links.map((link) => (
              <SidebarMenuItem key={link.title}>
                <SidebarMenuButton
                  tooltip={link.title}
                  isActive={link.title === "Home"}
                >
                  <link.icon />
                  <span>{link.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Private</SidebarGroupLabel>
          <SidebarMenu>
            {pages.map((page) => (
              <SidebarMenuItem key={page.title}>
                <SidebarMenuButton tooltip={page.title}>
                  <page.icon />
                  <span>{page.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings">
              <SettingsIcon />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <Option label="Look" value={look} options={["site", "app"]} onChange={setLook} />
        <Option
          label="Collapsible"
          value={collapsible}
          options={["offcanvas", "icon", "none"]}
          onChange={setCollapsible}
        />
        <Option
          label="Variant"
          value={variant}
          options={["sidebar", "floating", "inset"]}
          onChange={setVariant}
          disabled={collapsible === "none"}
        />
        <Option
          label="Side"
          value={side}
          options={["left", "right"]}
          onChange={setSide}
        />
      </div>
      {/* transform-gpu makes the sidebar's fixed position relative to the
          frame instead of the screen. */}
      <div className="relative h-[420px] w-full transform-gpu overflow-hidden rounded-lg ring-1 ring-border">
        {/* Ctrl+B stays with this site's own sidebar. */}
        <SidebarProvider keyboardShortcut={false} className="h-full min-h-0">
          {side === "left" && sidebar}
          <SidebarInset asChild>
            <div>
              <header className="flex h-11 shrink-0 items-center gap-2 px-3">
                <SidebarTrigger disabled={collapsible === "none"} />
                <span className="truncate text-sm text-muted-foreground">
                  Private / Product roadmap
                </span>
              </header>
              <div className="flex flex-col gap-2 px-6 pt-6 sm:px-12">
                <p className="text-title font-heading">Product roadmap</p>
                <p className="text-sm text-muted-foreground">
                  {collapsible === "none"
                    ? "This sidebar is always open."
                    : "Toggle the sidebar with the button above, or click its edge (the rail)."}
                </p>
              </div>
            </div>
          </SidebarInset>
          {/* A right sidebar comes after the inset. */}
          {side === "right" && sidebar}
        </SidebarProvider>
      </div>
    </div>
  )
}

function Option<T extends string>({
  label,
  value,
  options,
  onChange,
  disabled,
}: {
  label: string
  value: T
  options: T[]
  onChange: (value: T) => void
  disabled?: boolean
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-muted-foreground">{label}</span>
      <Tabs value={value} onValueChange={(value) => onChange(value as T)}>
        <TabsList aria-label={label}>
          {options.map((option) => (
            // These tabs switch a setting; there's no panel for them to point at.
            <TabsTrigger
              key={option}
              value={option}
              disabled={disabled}
              aria-controls={undefined}
            >
              {option}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  )
}
