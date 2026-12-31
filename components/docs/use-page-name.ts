import { useTranslations } from "next-intl"

import type { NavLink } from "@/lib/docs/registry"

/**
 * Names a page of the navigation: a component goes by its own name, any other
 * page by its name in the reader's language.
 */
export function usePageName() {
  const t = useTranslations("pages")

  return (link: NavLink) => (link.title === undefined ? t(`${link.href}.title`) : link.title)
}
