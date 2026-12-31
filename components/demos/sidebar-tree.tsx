"use client"

import * as React from "react"
import { cn } from "cn"
import type { Icon as IconComponent } from "@solar-icons/react/lib/types"
import { MenuDotsIcon } from "@solar-icons/react/bold"
import {
  AddIcon,
  AltArrowRightIcon,
  BookIcon,
  CopyIcon,
  DatabaseIcon,
  FileTextIcon,
  FlagIcon,
  LayersIcon,
  LightbulbIcon,
  LinkIcon,
  MapIcon,
  NotebookIcon,
  PenIcon,
  RocketIcon,
  ServerIcon,
  StarIcon,
  TargetIcon,
  TrashBinTrashIcon,
} from "@solar-icons/react/linear"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
} from "@/components/ui/sidebar"

type Page = {
  id: string
  title: string
  icon: IconComponent
  children?: Page[]
}

const initialPages: Page[] = [
  {
    id: "roadmap",
    title: "Product roadmap",
    icon: MapIcon,
    children: [
      { id: "goals", title: "Q3 goals", icon: TargetIcon },
      { id: "ideas", title: "Ideas", icon: LightbulbIcon },
    ],
  },
  {
    id: "wiki",
    title: "Engineering wiki",
    icon: BookIcon,
    children: [
      { id: "onboarding", title: "Onboarding", icon: FlagIcon },
      {
        id: "architecture",
        title: "Architecture",
        icon: LayersIcon,
        children: [
          { id: "services", title: "Services", icon: ServerIcon },
          { id: "data-model", title: "Data model", icon: DatabaseIcon },
        ],
      },
      { id: "releases", title: "Releases", icon: RocketIcon },
    ],
  },
  { id: "meetings", title: "Meeting notes", icon: NotebookIcon },
  { id: "journal", title: "บันทึกประจำวัน", icon: FileTextIcon },
]

type Tree = {
  selectedId: string
  openIds: string[]
  select: (id: string) => void
  setOpen: (id: string, open: boolean) => void
  addPage: (parentId?: string) => void
}

export default function SidebarTreeDemo() {
  const [pages, setPages] = React.useState(initialPages)
  const [openIds, setOpenIds] = React.useState(["wiki", "architecture"])
  const [selectedId, setSelectedId] = React.useState("services")
  const nextId = React.useRef(1)

  function setOpen(id: string, open: boolean) {
    setOpenIds((ids) =>
      ids.filter((openId) => openId !== id).concat(open ? [id] : [])
    )
  }

  // Adds an untitled page at the top level, or inside a page (and opens it).
  function addPage(parentId?: string) {
    const page = {
      id: `untitled-${nextId.current++}`,
      title: "Untitled",
      icon: FileTextIcon,
    }
    setPages((pages) =>
      parentId
        ? pages.map((parent) =>
            parent.id === parentId
              ? { ...parent, children: [...(parent.children ?? []), page] }
              : parent
          )
        : [...pages, page]
    )
    if (parentId) {
      setOpen(parentId, true)
    }
    setSelectedId(page.id)
  }

  const tree: Tree = {
    selectedId,
    openIds,
    select: setSelectedId,
    setOpen,
    addPage,
  }

  return (
    <SidebarProvider className="min-h-0 w-auto">
      <Sidebar
        collapsible="none"
        className="h-[400px] overflow-hidden rounded-lg ring-1 ring-sidebar-border"
      >
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Private</SidebarGroupLabel>
            <SidebarGroupAction
              aria-label="Add a page"
              onClick={() => addPage()}
            >
              <AddIcon />
            </SidebarGroupAction>
            <SidebarMenu>
              {pages.map((page) => (
                <PageItem key={page.id} page={page} tree={tree} />
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  )
}

// A top-level page: … and + show while its row is hovered.
function PageItem({ page, tree }: { page: Page; tree: Tree }) {
  const Icon = page.icon

  return (
    <Collapsible
      asChild
      open={tree.openIds.includes(page.id)}
      onOpenChange={(open) => tree.setOpen(page.id, open)}
    >
      <SidebarMenuItem>
        <SidebarMenuButton
          isActive={tree.selectedId === page.id}
          onClick={() => tree.select(page.id)}
          className="pl-7"
        >
          <Icon />
          <span>{page.title}</span>
        </SidebarMenuButton>
        {page.children && <PageToggle />}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuAction
              showOnHover
              aria-label="More actions"
              className="right-7"
            >
              <MenuDotsIcon />
            </SidebarMenuAction>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="right" align="start" className="w-52">
            <DropdownMenuItem>
              <StarIcon />
              Add to Favorites
            </DropdownMenuItem>
            <DropdownMenuItem>
              <LinkIcon />
              Copy link
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CopyIcon />
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuItem>
              <PenIcon />
              Rename
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <TrashBinTrashIcon />
              Move to Trash
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <SidebarMenuAction
          showOnHover
          aria-label="Add a page inside"
          onClick={() => tree.addPage(page.id)}
        >
          <AddIcon />
        </SidebarMenuAction>
        {page.children && (
          <CollapsibleContent>
            {/* Nested rows reach the right edge at every level. */}
            <SidebarMenuSub className="mr-0 pr-0">
              {page.children.map((child) => (
                <SubPageItem key={child.id} page={child} tree={tree} />
              ))}
            </SidebarMenuSub>
          </CollapsibleContent>
        )}
      </SidebarMenuItem>
    </Collapsible>
  )
}

// A nested page; its children nest another SidebarMenuSub.
function SubPageItem({ page, tree }: { page: Page; tree: Tree }) {
  const Icon = page.icon

  return (
    <Collapsible
      asChild
      open={tree.openIds.includes(page.id)}
      onOpenChange={(open) => tree.setOpen(page.id, open)}
    >
      <SidebarMenuSubItem>
        <SidebarMenuSubButton
          asChild
          isActive={tree.selectedId === page.id}
          className="w-full pl-7"
        >
          <button type="button" onClick={() => tree.select(page.id)}>
            <Icon />
            <span>{page.title}</span>
          </button>
        </SidebarMenuSubButton>
        {page.children && (
          <>
            <PageToggle className="top-1" />
            <CollapsibleContent>
              <SidebarMenuSub className="mr-0 pr-0">
                {page.children.map((child) => (
                  <SubPageItem key={child.id} page={child} tree={tree} />
                ))}
              </SidebarMenuSub>
            </CollapsibleContent>
          </>
        )}
      </SidebarMenuSubItem>
    </Collapsible>
  )
}

// The chevron left of a page's icon opens and closes the pages inside it.
function PageToggle({ className }: { className?: string }) {
  return (
    <CollapsibleTrigger asChild>
      <SidebarMenuAction
        aria-label="Pages inside"
        className={cn(
          "right-auto left-1 [&>svg]:size-3 [&>svg]:transition-transform [&>svg]:duration-(--acc-chevron) [&>svg]:ease-(--acc-ease) motion-reduce:[&>svg]:transition-none [&[data-state=open]>svg]:rotate-90",
          className
        )}
      >
        <AltArrowRightIcon />
      </SidebarMenuAction>
    </CollapsibleTrigger>
  )
}
