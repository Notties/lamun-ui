"use client"

import * as React from "react"
import { cn } from "cn"
import { useTranslations } from "next-intl"

import { AsideTrigger } from "@/components/docs/docs-aside"
import { LanguageLinks, LanguageSwitcher } from "@/components/docs/language-switcher"
import { ThemeSwitcher } from "@/components/docs/theme-switcher"
import { Button } from "@/components/ui/button"
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import { SoundToggle } from "@/components/ui/sound"
import { Link, usePathname } from "@/i18n/navigation"

// On a phone the theme button beside them leads to the Theme page. Sound waits
// for more room than that, such as a tablet's beside the open sidebar, which
// has it too.
const tabs = [
  { href: "/", name: "docs", className: undefined },
  { href: "/components", name: "components", className: undefined },
  { href: "/theme", name: "theme", className: "max-sm:hidden" },
  { href: "/foundations/sound", name: "sound", className: "@max-[38rem]/header:hidden" },
] as const

/** The tab a page is under: interactions and blocks are with the components. */
function tabOf(pathname: string | null) {
  if (pathname === "/theme" || pathname === "/foundations/sound") {
    return pathname
  }
  return pathname && /^\/components(\/|$)/.test(pathname) ? "/components" : "/"
}

function DocsHeader() {
  const { state, isMobile } = useSidebar()
  const t = useTranslations("nav")

  return (
    <header className="@container/header sticky top-0 z-10 flex h-13 shrink-0 items-center gap-1 border-b bg-background px-2 md:px-4">
      {/* The sidebar has one of its own while it's open. */}
      <SidebarTrigger
        aria-label={t("toggleSidebar")}
        className={!isMobile && state === "expanded" ? "md:hidden" : undefined}
      />
      <React.Suspense fallback={<HeaderTabs pathname={null} />}>
        <CurrentHeaderTabs />
      </React.Suspense>
      <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-1.5">
        <SoundToggle label={t("mute")} className="size-8 shrink-0 max-sm:hidden pointer-coarse:size-10 [&_svg]:size-4" />
        <ThemeSwitcher />
        <React.Suspense fallback={<LanguageLinks pathname="/" />}>
          <LanguageSwitcher />
        </React.Suspense>
        <React.Suspense fallback={null}>
          <AsideTrigger />
        </React.Suspense>
      </div>
    </header>
  )
}

function CurrentHeaderTabs() {
  return <HeaderTabs pathname={usePathname()} />
}

function HeaderTabs({ pathname }: { pathname: string | null }) {
  const t = useTranslations("nav")

  return (
    <nav aria-label={t("main")} className="flex items-center gap-0.5">
      {tabs.map(({ href, name, className }) => {
        const active = pathname !== null && tabOf(pathname) === href

        return (
          <Button
            key={href}
            asChild
            variant="ghost"
            size="sm"
            data-active={active || undefined}
            className={cn(
              "relative font-normal text-muted-foreground focus-visible:z-1 data-active:bg-secondary data-active:font-medium data-active:text-foreground max-sm:px-2",
              className
            )}
          >
            <Link href={href} aria-current={pathname === href ? "page" : undefined}>
              {t(name)}
            </Link>
          </Button>
        )
      })}
    </nav>
  )
}

export { DocsHeader }
