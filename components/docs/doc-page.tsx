import * as React from "react"
import { cn } from "cn"
import { useTranslations } from "next-intl"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Link } from "@/i18n/navigation"
import { groupHref, type NavGroupId } from "@/lib/docs/nav"

/** Children rise in one after another, 40ms apart (the last steps share one). */
const textReveal =
  "*:animate-text-reveal motion-reduce:*:animate-none! [&>*:nth-child(2)]:[--text-reveal-step:1] [&>*:nth-child(3)]:[--text-reveal-step:2] [&>*:nth-child(n+4)]:[--text-reveal-step:3]"

// Page header: where the page is, a 32px title and a muted lead line.
// Its lines rise into place one after another (transitions.dev's texts
// reveal, 18), so the eye lands on the title first.
function DocHeader({
  trail,
  title,
  description,
  className,
  children,
}: {
  /** The sidebar groups the page is in, outermost first; each links to its pages. */
  trail?: NavGroupId[]
  title: string
  description?: React.ReactNode
  className?: string
  children?: React.ReactNode
}) {
  const t = useTranslations("nav.groups")

  return (
    <header className={cn("flex flex-col gap-2 pt-8 pb-10 md:pt-9", textReveal, className)}>
      {trail && (
        <Breadcrumb className="mb-1.5">
          <BreadcrumbList className="-ml-1">
            {trail.map((group, i) => (
              <React.Fragment key={group}>
                {i > 0 && <BreadcrumbSeparator />}
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href={groupHref(group)}>{t(group)}</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      )}
      {/* Latin letters sit closer at this size; Thai ones would touch. */}
      <h1
        className={cn(
          "font-heading text-[2rem] leading-10 font-medium text-foreground",
          !/[\u0E00-\u0E7F]/.test(title) && "tracking-[-0.02em]"
        )}
      >
        {title}
      </h1>
      {description && (
        <p className="max-w-2xl text-base text-muted-foreground">
          {description}
        </p>
      )}
      {children}
    </header>
  )
}

// Section heading over a hairline divider, like "Appearance" in the settings.
// The id and data-section list it under "On this page", beside the page. The
// id is the same in every language, so a link to a section keeps working.
function DocSection({
  id,
  title,
  description,
  className,
  children,
}: {
  id: string
  title: string
  description?: React.ReactNode
  className?: string
  children?: React.ReactNode
}) {
  return (
    <section
      id={id}
      data-section={title}
      className={cn("scroll-mt-16 pb-12", className)}
    >
      <h2 className="border-b pb-3 text-base font-medium text-foreground">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          {description}
        </p>
      )}
      <div className="mt-5">{children}</div>
    </section>
  )
}

function InlineCode({ className, ...props }: React.ComponentProps<"code">) {
  return (
    <code
      className={cn(
        "rounded-md bg-subtle px-1.5 py-0.5 font-mono text-[0.85em] text-foreground",
        className
      )}
      {...props}
    />
  )
}

/** A link inside a sentence, to a page here ("/theme") or to another site. */
function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const className =
    "text-link underline decoration-link/40 underline-offset-4 hover:decoration-link"

  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  )
}

/**
 * What <code> in a message turns into, for `t.rich()`, and <link> in a message
 * that has one: a link to `href`.
 */
const textTags = (href?: string) => ({
  code: (text: React.ReactNode) => <InlineCode>{text}</InlineCode>,
  ...(href && {
    link: (text: React.ReactNode) => <TextLink href={href}>{text}</TextLink>,
  }),
})

// Renders `backtick` spans in plain registry strings as inline code.
function RichText({ text }: { text: string }) {
  return text
    .split(/(`[^`]+`)/g)
    .map((part, index) =>
      part.startsWith("`") && part.endsWith("`") ? (
        <InlineCode key={index}>{part.slice(1, -1)}</InlineCode>
      ) : (
        <React.Fragment key={index}>{part}</React.Fragment>
      )
    )
}

export { DocHeader, DocSection, InlineCode, RichText, textTags }
