"use client"

import * as React from "react"
import { cn } from "cn"
import { useLocale, useTranslations, type Locale } from "next-intl"

import { isKeepingPlace, rememberPlace } from "@/components/docs/keep-place"
import { Button } from "@/components/ui/button"
import { Link, usePathname, useRouter } from "@/i18n/navigation"

// Each language in its own words, so people find theirs from any other.
const languages: { locale: Locale; short: string; name: string }[] = [
  { locale: "th", short: "ไทย", name: "ภาษาไทย" },
  { locale: "en", short: "EN", name: "English" },
]

function LanguageSwitcher() {
  return <LanguageLinks pathname={usePathname()} />
}

// The page's languages side by side. A phone has room for one button: the
// language to change to.
function LanguageLinks({ pathname }: { pathname: string }) {
  const router = useRouter()
  const t = useTranslations("language")
  // A picked language is marked right away, while its page is on the way.
  const [current, setCurrent] = React.useOptimistic(useLocale())
  const groupRef = React.useRef<HTMLDivElement>(null)

  // The page in the picked language has a switcher of its own, and the keyboard's
  // focus goes there: to that language or, on a phone, which hides it, to the other.
  React.useLayoutEffect(() => {
    if (!isKeepingPlace()) {
      return
    }
    for (const which of ["a:not([aria-current])", "a[aria-current]"]) {
      groupRef.current?.querySelector<HTMLElement>(which)?.focus({ preventScroll: true })
    }
  }, [])

  // The same page at the same place, with what else is in the address: an open
  // group, a section. The links are real, so a click with a modifier key, such
  // as a new tab, is the browser's.
  function change(event: React.MouseEvent<HTMLAnchorElement>, locale: Locale) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()
    if (locale === current) {
      return
    }
    rememberPlace()
    React.startTransition(() => {
      setCurrent(locale)
      router.replace(pathname + window.location.search + window.location.hash, {
        locale,
        scroll: false,
      })
    })
  }

  return (
    <div
      ref={groupRef}
      role="group"
      aria-label={t("label")}
      className="flex shrink-0 items-center sm:h-8 sm:rounded-md sm:border sm:bg-muted sm:p-0.5 sm:pointer-coarse:h-10"
    >
      {languages.map(({ locale, short, name }) => (
        <Button
          key={locale}
          asChild
          variant="ghost"
          size="sm"
          className={cn(
            "font-normal text-muted-foreground max-sm:min-w-8 max-sm:px-1.5 max-sm:pointer-coarse:min-w-10",
            "sm:h-full sm:rounded-[calc(var(--radius-md)-3px)] sm:px-2.5 sm:text-xs",
            "aria-current:max-sm:hidden sm:aria-current:bg-card sm:aria-current:font-medium sm:aria-current:text-foreground sm:aria-current:shadow-resting"
          )}
        >
          <Link
            href={pathname}
            locale={locale}
            lang={locale}
            aria-label={name}
            aria-current={locale === current || undefined}
            onClick={(event) => change(event, locale)}
          >
            {short}
          </Link>
        </Button>
      ))}
    </div>
  )
}

export { LanguageLinks, LanguageSwitcher }
