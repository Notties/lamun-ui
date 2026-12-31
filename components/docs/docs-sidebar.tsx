"use client"

import * as React from "react"
import { cn } from "cn"
import { AltArrowRightIcon, CheckCircleIcon } from "@solar-icons/react/linear"
import { useTranslations } from "next-intl"

import { DocsMenu } from "@/components/docs/docs-menu"
import { DocsSearch } from "@/components/docs/docs-search"
import {
  readStoredGroups,
  setGroupOpen,
  useOpenGroups,
} from "@/components/docs/nav-groups"
import { parseGroupIds, scrollTopToReveal } from "@/components/docs/sidebar-state"
import { usePageName } from "@/components/docs/use-page-name"
import { Badge } from "@/components/ui/badge"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Link, usePathname } from "@/i18n/navigation"
import { groupsOfPath, navLinks, navSections, type NavGroupId } from "@/lib/docs/nav"
import type { NavLink } from "@/lib/docs/registry"

function DocsSidebar({ version }: { version: string }) {
  const t = useTranslations("nav")

  return (
    <Sidebar>
      <SidebarHeader className="gap-2 pt-2.5">
        <div className="flex items-center gap-1">
          <div className="min-w-0 flex-1">
            <DocsMenu version={version} />
          </div>
          <SidebarTrigger aria-label={t("toggleSidebar")} />
        </div>
        <DocsSearch />
      </SidebarHeader>
      <SidebarContent className="pb-6">
        {/* usePathname can suspend while prerendering; the fallback is the
            same navigation without an active row. */}
        <React.Suspense fallback={<DocsNav pathname={null} />}>
          <ActiveDocsNav />
        </React.Suspense>
      </SidebarContent>
      {/* The list fades out above the footer instead of being cut. */}
      <SidebarFooter className="relative px-4 pt-1 pb-3 before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-8 before:bg-linear-to-t before:from-sidebar before:to-transparent">
        <VersionLink version={version} />
      </SidebarFooter>
      <SidebarRail aria-label={t("toggleSidebar")} title={t("toggleSidebar")} />
    </Sidebar>
  )
}

/** The version the site is at, which leads to what came with it. */
function VersionLink({ version }: { version: string }) {
  const t = useTranslations("nav")
  const { setOpenMobile } = useSidebar()

  return (
    <Link
      href="/changelog"
      onNavigate={() => setOpenMobile(false)}
      className="flex w-fit items-center gap-2 rounded-sm text-xs text-muted-foreground transition-colors hover:text-foreground"
    >
      <CheckCircleIcon className="size-3.5 text-success-foreground" />
      {t("version", { version })}
    </Link>
  )
}

function ActiveDocsNav() {
  const pathname = usePathname()
  return <DocsNav pathname={pathname} />
}

const NO_GROUPS: string[] = []

function DocsNav({ pathname }: { pathname: string | null }) {
  const openGroups = useOpenGroups()
  // The current page's own groups that were closed while on it.
  const [closed, setClosed] = React.useState({ at: pathname, ids: NO_GROUPS })
  const activeGroups = (pathname && groupsOfPath[pathname]) || NO_GROUPS
  const closedHere = closed.at === pathname ? closed.ids : NO_GROUPS
  const navRef = React.useRef<HTMLDivElement>(null)

  // The pre-paint style (sidebar-script.tsx) has done its job once the groups
  // React renders match the stored ones.
  React.useLayoutEffect(() => {
    const style = document.getElementById("sidebar-groups-prepaint")
    if (style && pathname !== null && openGroups.join() === parseGroupIds(readStoredGroups()).join()) {
      style.remove()
    }
  }, [openGroups, pathname])

  // The section and folder of the current page are open until they're closed
  // there. Until the path is known every group stays as prerendered, open, and
  // the pre-paint style decides what shows.
  const groupProps = (id: NavGroupId) => ({
    id,
    open:
      pathname === null ||
      (activeGroups.includes(id) ? !closedHere.includes(id) : openGroups.includes(id)),
    onOpenChange: (open: boolean) => {
      setGroupOpen(id, open)
      const others = closedHere.filter((other) => other !== id)
      setClosed({ at: pathname, ids: open ? others : [...others, id] })
    },
  })

  // Keep the current page in view by scrolling the sidebar's own list, never
  // the page (scrollIntoView would move the page too).
  React.useEffect(() => {
    const nav = navRef.current
    const view = nav?.closest<HTMLElement>('[data-slot="sidebar-content"]')
    const item = nav?.querySelector<HTMLElement>(
      '[data-sidebar="menu-button"][data-active="true"]'
    )
    if (!view || !item) {
      return
    }
    const bounds = view.getBoundingClientRect()
    const top = scrollTopToReveal(
      { top: bounds.top, bottom: bounds.bottom, scrollTop: view.scrollTop },
      item.getBoundingClientRect()
    )
    if (top !== null) {
      view.scrollTop = top
    }
  }, [pathname])

  return (
    <div ref={navRef} className="flex flex-col gap-2 pt-1 [--focus-outline-offset:-2px]">
      <SidebarGroup className="py-0">
        <SidebarMenu className="gap-0.5">
          {navLinks.map((link) => (
            <NavItem key={link.href} link={link} active={pathname === link.href} />
          ))}
        </SidebarMenu>
      </SidebarGroup>
      <SidebarSeparator />
      <SidebarGroup className="py-0">
        <SidebarMenu className="gap-0.5">
          {navSections.map((section) => (
            <NavGroup
              key={section.id}
              icon={section.icon}
              count={section.count}
              className={rowClassName}
              {...groupProps(section.id)}
            >
              {section.links?.map((link) => (
                <NavItem key={link.href} link={link} active={pathname === link.href} depth={1} />
              ))}
              {section.folders?.map((folder) => (
                <NavGroup
                  key={folder.id}
                  icon={folder.icon}
                  count={folder.links.length}
                  className="h-8 gap-2 rounded-(--radius-row) pr-2.5 pl-9 font-normal [&_svg:not([class*='size-'])]:size-4"
                  {...groupProps(folder.id)}
                >
                  {folder.links.map((link) => (
                    <NavItem key={link.href} link={link} active={pathname === link.href} depth={2} />
                  ))}
                </NavGroup>
              ))}
            </NavGroup>
          ))}
        </SidebarMenu>
      </SidebarGroup>
    </div>
  )
}

const subscribeNever = () => () => {}

// A row that opens the list under it: a section, or a folder of pages in one.
function NavGroup({
  id,
  icon: Icon,
  count,
  open,
  onOpenChange,
  className,
  children,
}: {
  id: NavGroupId
  icon: NavLink["icon"]
  count: number
  open: boolean
  onOpenChange: (open: boolean) => void
  className: string
  children: React.ReactNode
}) {
  const t = useTranslations("nav.groups")
  // The prerendered page shows its groups at once: the opening animation would
  // play as the page loads, and again once React takes over.
  const hydrated = React.useSyncExternalStore(subscribeNever, () => true, () => false)

  return (
    <Collapsible asChild open={open} onOpenChange={onOpenChange}>
      <SidebarMenuItem data-nav-group={id}>
        <SidebarMenuButton
          asChild
          className={cn(
            // Turns down while the group is open.
            "data-[state=open]:**:data-nav-chevron:rotate-90",
            className
          )}
        >
          <CollapsibleTrigger>
            <Icon />
            <span className="flex-1 truncate">{t(id)}</span>
            <span className="text-xs font-normal text-muted-foreground tabular-nums">{count}</span>
            <AltArrowRightIcon
              data-nav-chevron
              className="size-3.5! transition-[rotate] duration-(--acc-chevron) ease-(--acc-ease) motion-reduce:transition-none"
            />
          </CollapsibleTrigger>
        </SidebarMenuButton>
        <CollapsibleContent className={hydrated ? undefined : "animate-none!"}>
          <SidebarMenu className="gap-0.5 py-0.5">{children}</SidebarMenu>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  )
}

const rowClassName =
  "h-9 gap-2.5 rounded-md px-2.5 font-medium text-foreground [&_svg:not([class*='size-'])]:size-4 [:where(&_svg)]:text-soft-foreground"

// Pages in a section are text only, in line with the name of their group. Every
// page of the docs writes all 200 of them, so they share one class (nav-page in
// app/globals.css) instead of each carrying the many of SidebarMenuButton.
const nestedClassNames = {
  1: "nav-page pl-9",
  2: "nav-page pl-15",
}

function NavItem({
  link,
  active,
  depth = 0,
}: {
  link: NavLink
  active: boolean
  /** How many groups the page is inside. */
  depth?: 0 | 1 | 2
}) {
  const { setOpenMobile } = useSidebar()
  const pageName = usePageName()
  const t = useTranslations("nav.status")
  const { href, icon: Icon, status } = link
  const row = (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onNavigate={() => setOpenMobile(false)}
      {...(depth > 0 && {
        "data-sidebar": "menu-button",
        "data-active": active || undefined,
        className: nestedClassNames[depth as 1 | 2],
      })}
    >
      {depth === 0 && <Icon />}
      <span className="flex-1 truncate">{pageName(link)}</span>
      {status && <Badge variant={status === "new" ? "info" : "default"}>{t(status)}</Badge>}
    </Link>
  )

  if (depth > 0) {
    return <li>{row}</li>
  }

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={active}
        className={cn(
          rowClassName,
          "data-active:bg-foreground/7 data-active:font-medium data-active:text-foreground data-active:[:where(&_svg)]:text-link"
        )}
      >
        {row}
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

export { DocsSidebar }
