import { usePageName } from "@/components/docs/use-page-name"
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import type { NavLink } from "@/lib/docs/registry"

/** Pages as a row of small buttons, each with its icon. */
export function PageLinks({ links }: { links: NavLink[] }) {
  const pageName = usePageName()

  return (
    <div className="flex flex-wrap gap-1.5">
      {links.map((link) => (
        <Button key={link.href} variant="outline" size="sm" asChild>
          <Link href={link.href}>
            <link.icon data-icon="inline-start" className="text-icon" />
            {pageName(link)}
          </Link>
        </Button>
      ))}
    </div>
  )
}
