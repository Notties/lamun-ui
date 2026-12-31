"use client"

import * as React from "react"
import { MagnifierIcon } from "@solar-icons/react/linear"
import { useTranslations } from "next-intl"

import { usePageName } from "@/components/docs/use-page-name"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { KbdGroup } from "@/components/ui/kbd"
import { useSidebar } from "@/components/ui/sidebar"
import { useRouter } from "@/i18n/navigation"
import { docLinks } from "@/lib/docs/registry"
import { pageFilter } from "@/lib/docs/search"
import { searchWords } from "@/lib/docs/search-words"

const sections = ["getting-started", "foundations", "components", "blocks"] as const

/** How many pages the box has room for before it's scrolled. */
const IN_SIGHT = 12

function DocsSearch() {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()
  const { setOpenMobile } = useSidebar()
  const t = useTranslations("search")

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((open) => !open)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  // Routes stay mounted across navigation, so close everything explicitly.
  function go(href: string) {
    setOpen(false)
    setOpenMobile(false)
    router.push(href)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-8 w-full items-center gap-2 rounded-(--radius-row) bg-background px-2 text-sm text-muted-foreground border border-border transition-colors hover:border-input hover:text-soft-foreground"
      >
        <MagnifierIcon className="size-4 text-icon" />
        <span>{t("button")}</span>
        <KbdGroup keys={["mod", "K"]} className="ml-auto" />
      </button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title={t("title")}
        description={t("description")}
      >
        {/* Each page is found by its name and, in either language, its words. */}
        <Command filter={pageFilter}>
          <CommandInput placeholder={t("placeholder")} />
          <CommandList>
            <CommandEmpty>{t("empty")}</CommandEmpty>
            <Pages onOpen={go} />
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

/** Every page there is. Those in sight come with the box and the rest right after, so it opens without a wait. */
function Pages({ onOpen }: { onOpen: (href: string) => void }) {
  const groupName = useTranslations("nav.groups")
  const pageName = usePageName()
  const many = React.useDeferredValue(docLinks.length, IN_SIGHT)
  const links = sections.flatMap((section) => docLinks.filter((link) => link.section === section)).slice(0, many)

  return sections
    .map((section) => ({ section, pages: links.filter((link) => link.section === section) }))
    .filter(({ pages }) => pages.length > 0)
    .map(({ section, pages }) => (
      <CommandGroup key={section} heading={groupName(section)}>
        {pages.map((link) => (
          <CommandItem
            key={link.href}
            value={link.href}
            keywords={[pageName(link), searchWords[link.href]]}
            onSelect={() => onOpen(link.href)}
          >
            <link.icon />
            {pageName(link)}
          </CommandItem>
        ))}
      </CommandGroup>
    ))
}

export { DocsSearch }
