"use client"

import * as React from "react"
import {
  AltArrowDownIcon,
  ArrowRightUpIcon,
  CodeSquareIcon,
  HistoryIcon,
  HomeIcon,
  KeyboardIcon,
  PaintBrushIcon,
  WidgetIcon,
} from "@solar-icons/react/linear"
import { useTranslations } from "next-intl"

import { LamunMark } from "@/components/docs/lamun-mark"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { KbdGroup } from "@/components/ui/kbd"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { Link } from "@/i18n/navigation"
import { siteConfig } from "@/lib/site"

// In a text field, "?" is typing; anywhere else it opens the shortcuts.
function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
  )
}

// The site's name at the top of the sidebar opens a menu, like a workspace
// switcher: where to go, the shortcuts and the source.
function DocsMenu({ version }: { version: string }) {
  const [shortcutsOpen, setShortcutsOpen] = React.useState(false)
  const { setOpenMobile } = useSidebar()
  const closeMobile = () => setOpenMobile(false)
  const pages = useTranslations("pages")
  const t = useTranslations("shortcuts")

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.key === "?" &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !isTyping(event.target)
      ) {
        event.preventDefault()
        setShortcutsOpen(true)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <>
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton className="h-9 w-fit max-w-full px-1.5 text-foreground data-open:bg-sidebar-accent">
                <LamunMark className="size-5" />
                <span className="truncate">{siteConfig.name}</span>
                <AltArrowDownIcon className="size-3" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
            >
              <DropdownMenuLabel className="flex items-center gap-2">
                {siteConfig.name}
                <span className="ml-auto font-normal tabular-nums">v{version}</span>
              </DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link href="/" onNavigate={closeMobile}>
                  <HomeIcon />
                  {pages("/.title")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/components" onNavigate={closeMobile}>
                  <WidgetIcon />
                  {pages("/components.title")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/theme" onNavigate={closeMobile}>
                  <PaintBrushIcon />
                  {pages("/theme.title")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/changelog" onNavigate={closeMobile}>
                  <HistoryIcon />
                  {pages("/changelog.title")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => setShortcutsOpen(true)}>
                <KeyboardIcon />
                {t("title")}
                <DropdownMenuShortcut>?</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href={siteConfig.repository} target="_blank" rel="noreferrer">
                  <CodeSquareIcon />
                  GitHub
                  <ArrowRightUpIcon className="ml-auto size-3.5 text-faint-foreground" />
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
      <KeyboardShortcuts open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
    </>
  )
}

function KeyboardShortcuts({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const t = useTranslations("shortcuts")
  const shortcuts = [
    { action: t("search"), keys: ["mod", "K"] },
    { action: t("sidebar"), keys: ["mod", "B"] },
    { action: t("title"), keys: ["?"] },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>
        <ul className="flex flex-col">
          {shortcuts.map((shortcut) => (
            <li
              key={shortcut.action}
              className="flex items-center justify-between gap-4 border-b py-2.5 text-sm last:border-b-0"
            >
              {shortcut.action}
              <KbdGroup keys={shortcut.keys} />
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  )
}

export { DocsMenu }
