import { cn } from "cn"
import { ArrowRightIcon } from "@solar-icons/react/linear"
import { useTranslations } from "next-intl"

import { Link } from "@/i18n/navigation"
import type { ComponentEntry } from "@/lib/docs/registry"

/** What the overview shows for one component. */
export type OverviewContent = { content: React.ReactNode }

// One component in the overview: a header with its name and a link to its
// docs page, then the examples on a muted stage.
function OverviewCell({
  entry,
  className,
  children,
}: {
  entry: ComponentEntry
  className?: string
  children: React.ReactNode
}) {
  const t = useTranslations("theme.overview")
  const Icon = entry.icon
  const headingId = `ov-${entry.slug}`

  return (
    <section
      aria-labelledby={headingId}
      className={cn("flex min-w-0 flex-col gap-2.5 rounded-xl p-2.5 ring-1 ring-border", className)}
    >
      <div className="flex items-center justify-between gap-2 px-1.5 pt-0.5">
        <h4 id={headingId} className="flex items-center gap-2 text-sm font-medium">
          <Icon className="size-4 text-icon" />
          {entry.title}
        </h4>
        <Link
          href={`/components/${entry.slug}`}
          aria-label={t("docsOf", { name: entry.title })}
          className="group/learn flex items-center gap-1 rounded-sm text-xs text-muted-foreground transition-colors hover:text-link"
        >
          {t("docs")}
          {/* transitions.dev's learn more hover (24): the arrow leans toward
              where the link goes. */}
          <ArrowRightIcon className="size-3.5 transition-transform duration-(--learn-out) ease-(--learn-ease) group-hover/learn:translate-x-(--learn-shift) group-hover/learn:duration-(--learn-in) motion-reduce:transition-none" />
        </Link>
      </div>
      <div className="flex min-w-0 flex-col gap-3 rounded-lg bg-muted p-3">
        {children}
      </div>
    </section>
  )
}

/** A labelled group of examples, like a row of variants or one state. */
function Sample({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <span className="text-xs text-muted-foreground">{label}</span>
      <div className={className}>{children}</div>
    </div>
  )
}

export { OverviewCell, Sample }
