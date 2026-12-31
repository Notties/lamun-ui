import {
  BookIcon,
  HomeIcon,
  InboxIcon,
  MagnifierIcon,
  MapIcon,
  NotebookIcon,
} from "@solar-icons/react/linear"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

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

export default function SidebarPeekDemo() {
  return (
    // transform-gpu makes the sidebar's fixed position relative to the frame.
    <div className="relative h-[360px] w-full transform-gpu overflow-hidden rounded-lg ring-1 ring-border">
      <SidebarProvider
        defaultOpen={false}
        peekOnHover
        keyboardShortcut={false}
        className="h-full min-h-0"
      >
        <Sidebar className="h-full">
          {/* The peek covers the header's button, so the sidebar has one too. */}
          <SidebarHeader className="flex-row items-center justify-between">
            <span className="px-2 text-sm font-medium">Workspace</span>
            <SidebarTrigger aria-label="Keep the sidebar open" />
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
            <SidebarGroup>
              <SidebarGroupLabel>Private</SidebarGroupLabel>
              <SidebarMenu>
                {pages.map((page) => (
                  <SidebarMenuItem key={page.title}>
                    <SidebarMenuButton>
                      <page.icon />
                      <span>{page.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset asChild>
          <div>
            <header className="flex h-11 shrink-0 items-center gap-2 px-3">
              <SidebarTrigger />
              <span className="truncate text-sm text-muted-foreground">
                Hover the button, or the left edge
              </span>
            </header>
            <div className="flex flex-col gap-2 px-6 pt-6 sm:px-12">
              <p className="text-title font-heading">Home</p>
              <p className="text-sm text-muted-foreground">
                The sidebar covers the page while you hover, and hides when the
                pointer leaves. Click the button at its top to keep it open.
              </p>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
