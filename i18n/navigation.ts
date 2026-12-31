import { createNavigation } from "next-intl/navigation"

import { routing } from "@/i18n/routing"

// Next's navigation, minus the language: links and paths are written without
// it ("/theme") and stay in the reader's language.
export const { Link, usePathname, useRouter, getPathname } = createNavigation(routing)
