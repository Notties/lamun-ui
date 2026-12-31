"use client"

import * as React from "react"
import {
  AltArrowRightIcon,
  BoxIcon,
  CartIcon,
  ChartSquareIcon,
  UsersGroupRoundedIcon,
} from "@solar-icons/react/linear"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
} from "@/components/ui/sidebar"

const sections = [
  {
    title: "งานขาย",
    icon: CartIcon,
    pages: [
      { title: "ออร์เดอร์", count: 12 },
      { title: "ใบเสนอราคา" },
      { title: "คืนสินค้า", count: 2 },
    ],
  },
  {
    title: "คลังสินค้า",
    icon: BoxIcon,
    pages: [
      { title: "สินค้าทั้งหมด" },
      { title: "รับของเข้า", count: 3 },
      { title: "โอนระหว่างสาขา" },
      { title: "นับสต็อก" },
    ],
  },
  {
    title: "ลูกค้า",
    icon: UsersGroupRoundedIcon,
    pages: [{ title: "รายชื่อลูกค้า" }, { title: "แต้มสะสม" }],
  },
  {
    title: "รายงาน",
    icon: ChartSquareIcon,
    pages: [{ title: "ยอดขายรายวัน" }, { title: "ภาษีขาย" }],
  },
]

export default function SidebarSectionsDemo() {
  const [query, setQuery] = React.useState("")
  const [open, setOpen] = React.useState(["งานขาย"])
  const [current, setCurrent] = React.useState("ออร์เดอร์")

  // While searching, only the pages that match show, with their section open.
  const search = query.trim()
  const shown = sections
    .map((section) => ({
      ...section,
      pages: section.pages.filter((page) => page.title.includes(search)),
    }))
    .filter((section) => section.pages.length > 0)

  return (
    <SidebarProvider className="min-h-0 w-auto">
      <Sidebar
        collapsible="none"
        className="h-[440px] overflow-hidden rounded-lg ring-1 ring-sidebar-border"
      >
        <SidebarHeader>
          <SidebarInput
            type="search"
            placeholder="ค้นหาเมนู"
            aria-label="ค้นหาเมนู"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              {shown.map((section) => (
                <Collapsible
                  key={section.title}
                  asChild
                  open={search !== "" || open.includes(section.title)}
                  onOpenChange={(next) =>
                    setOpen((all) =>
                      next
                        ? [...all, section.title]
                        : all.filter((title) => title !== section.title)
                    )
                  }
                >
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      className="[&[data-state=open]>svg:last-child]:rotate-90"
                    >
                      <CollapsibleTrigger>
                        <section.icon />
                        <span className="flex-1">{section.title}</span>
                        <AltArrowRightIcon className="size-3.5! transition-[rotate] motion-reduce:transition-none" />
                      </CollapsibleTrigger>
                    </SidebarMenuButton>
                    <CollapsibleContent>
                      <SidebarMenuSub className="my-1">
                        {section.pages.map((page) => (
                          <SidebarMenuSubItem key={page.title}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={current === page.title}
                            >
                              <button
                                type="button"
                                className="w-full"
                                onClick={() => setCurrent(page.title)}
                              >
                                <span className="flex-1 truncate text-left">
                                  {page.title}
                                </span>
                                {page.count && (
                                  <span className="text-xs text-muted-foreground tabular-nums">
                                    {page.count}
                                  </span>
                                )}
                              </button>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              ))}
            </SidebarMenu>
            {shown.length === 0 && (
              <p className="px-2 py-1.5 text-sm text-muted-foreground">
                ไม่มีเมนูชื่อ “{search}”
              </p>
            )}
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  )
}
