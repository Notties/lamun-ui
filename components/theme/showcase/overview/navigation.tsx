import { MenuDotsIcon } from "@solar-icons/react/bold"
import {
  AddIcon,
  FileTextIcon,
  HomeIcon,
  InboxIcon,
  KanbanIcon,
  MagnifierIcon,
  TableIcon,
} from "@solar-icons/react/linear"

import {
  Sample,
  type OverviewContent,
} from "@/components/theme/showcase/overview/cell"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const navigationCells: Record<string, OverviewContent> = {
  sidebar: {
    content: (
      <SidebarProvider className="min-h-0">
        <Sidebar
          collapsible="none"
          className="w-full rounded-lg ring-1 ring-sidebar-border"
        >
          <SidebarContent>
            <SidebarGroup>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <MagnifierIcon />
                    Search
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive>
                    <HomeIcon />
                    Home
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <InboxIcon />
                    Inbox
                  </SidebarMenuButton>
                  <SidebarMenuBadge>3</SidebarMenuBadge>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Private</SidebarGroupLabel>
              <SidebarGroupAction aria-label="Add a page">
                <AddIcon />
              </SidebarGroupAction>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <FileTextIcon />
                    Product roadmap
                  </SidebarMenuButton>
                  <SidebarMenuAction aria-label="Page actions">
                    <MenuDotsIcon />
                  </SidebarMenuAction>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <FileTextIcon />
                    บันทึกประจำวัน
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>
    ),
  },
  breadcrumb: {
    content: (
      <>
        <Sample label="Collapsed path">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <button type="button">Acme</button>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbEllipsis />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <button type="button">Projects</button>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Roadmap</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Sample>
        <Sample label="Two levels">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <button type="button">Settings</button>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Members</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Sample>
      </>
    ),
  },
  tabs: {
    content: (
      <>
        <Sample label="Segmented">
          <Tabs defaultValue="members">
            <TabsList>
              <TabsTrigger value="members">Members</TabsTrigger>
              <TabsTrigger value="guests">Guests</TabsTrigger>
              <TabsTrigger value="groups">Groups</TabsTrigger>
            </TabsList>
          </Tabs>
        </Sample>
        <Sample label="Line, with icons">
          <Tabs defaultValue="board">
            <TabsList variant="line">
              <TabsTrigger value="board">
                <KanbanIcon data-icon="inline-start" />
                Board
              </TabsTrigger>
              <TabsTrigger value="table">
                <TableIcon data-icon="inline-start" />
                Table
              </TabsTrigger>
            </TabsList>
            <TabsContent value="board" className="text-sm text-muted-foreground">
              3 groups, 7 cards
            </TabsContent>
            <TabsContent value="table" className="text-sm text-muted-foreground">
              7 rows, 4 properties
            </TabsContent>
          </Tabs>
        </Sample>
      </>
    ),
  },
}
