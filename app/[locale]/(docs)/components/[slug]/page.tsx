import { Fragment, Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { useTranslations } from "next-intl"
import { getLocale, getTranslations } from "next-intl/server"

import { CodeBlock } from "@/components/docs/code-block"
import { ComponentPreview } from "@/components/docs/component-preview"
import {
  DocHeader,
  DocSection,
  InlineCode,
  RichText,
  textTags,
} from "@/components/docs/doc-page"
import { SoundMatches } from "@/components/docs/sound-matches"
import { StructuredData } from "@/components/docs/structured-data"
import { WideContent } from "@/components/docs/wide-content"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { drawnOnCard, hoversOnCard } from "@/lib/docs/catalog"
import {
  getArcComponent,
  type ArcEntry,
} from "@/lib/docs/arc-registry"
import { beuiComponents, getBeuiComponent } from "@/lib/docs/beui-registry"
import { demosOf, vendoredDocs, type ArcDocs } from "@/lib/docs/component-docs"
import { componentSounds, quietComponents } from "@/lib/docs/component-sounds"
import { getDocsText } from "@/lib/docs/docs-text"
import { describePage } from "@/lib/docs/page-metadata"
import { groupsOfPath, navFolderId } from "@/lib/docs/nav"
import {
  components,
  getComponent,
  type ComponentApi,
} from "@/lib/docs/registry"
import { sectionId } from "@/lib/docs/sections"
import { breadcrumbs } from "@/lib/docs/structured-data"
import { siteConfig } from "@/lib/site"

const onCard = (slug: string) => drawnOnCard.has(slug) || hoversOnCard.has(slug)

/** Puts an English text of the page in the reader's language. */
type Translate = (english: string) => string

type Params = PageProps<"/[locale]/components/[slug]">["params"]

// The build writes the design system's own components. The ones that came with
// Arc and beUI, 130 in two languages, are written the first time someone opens
// them and kept from then on: with all of them the build is over 220 MB, more
// than some hosts take.
export function generateStaticParams() {
  return components.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/components/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const component = getComponent(slug) ?? getArcComponent(slug) ?? getBeuiComponent(slug)
  if (!component) {
    return {}
  }
  const text = await getDocsText("components", slug)

  return describePage(`/components/${slug}`, {
    title: component.title,
    description: text(component.description),
  })
}

// The page itself stays synchronous so navigations can show the skeleton
// right away; everything that depends on the slug streams in behind Suspense.
export default function ComponentPage({
  params,
}: PageProps<"/[locale]/components/[slug]">) {
  return (
    <Suspense fallback={<ComponentPageSkeleton />}>
      <ComponentDoc params={params} />
    </Suspense>
  )
}

async function ComponentDoc({ params }: { params: Params }) {
  const { slug } = await params
  const component = getComponent(slug)
  const vendored = getArcComponent(slug) ?? getBeuiComponent(slug)
  const docs = vendoredDocs[slug]
  const text = await getDocsText("components", slug)

  if (vendored && docs) {
    return (
      <>
        <ComponentData slug={slug} title={vendored.title} />
        <VendoredDoc component={vendored} docs={docs} text={text} />
      </>
    )
  }
  if (!component) {
    notFound()
  }
  const t = await getTranslations("component")

  return (
    <>
      <ComponentData slug={slug} title={component.title} />
      <DocHeader
        trail={["components", navFolderId(component.category)]}
        title={component.title}
        description={text(component.description)}
      >
        <p className="mt-1 text-xs text-muted-foreground">
          {t.rich("source", { ...textTags(), path: `components/ui/${component.file ?? component.slug}.tsx` })}
        </p>
      </DocHeader>
      <Previews component={component} text={text} />
      <Sounds slug={component.slug} />
      {component.anatomy && (
        <DocSection id="anatomy" title={t("anatomy.title")} description={t("anatomy.description")}>
          {/* Shown in full, without the code block's scroll. */}
          <CodeBlock code={component.anatomy} className="[&>pre]:max-h-none" />
        </DocSection>
      )}
      {component.api && (
        <DocSection
          id="api-reference"
          title={t("api.title")}
          description={t("api.description")}
        >
          <div className="flex flex-col gap-8">
            {component.api.map((part) => (
              <ApiTable key={part.name} part={part} text={text} />
            ))}
          </div>
        </DocSection>
      )}
      {component.notes && (
        <DocSection id="notes" title={t("notes")}>
          <NoteList notes={component.notes} text={text} />
        </DocSection>
      )}
    </>
  )
}

/** Where the page is, for search engines to show in place of its address. */
async function ComponentData({ slug, title }: { slug: string; title: string }) {
  const t = await getTranslations("pages")

  return (
    <StructuredData
      data={breadcrumbs(await getLocale(), [
        { name: siteConfig.name, path: "/" },
        { name: t("/components.title"), path: "/components" },
        { name: title, path: `/components/${slug}` },
      ])}
    />
  )
}

function VendoredDoc({
  component,
  docs,
  text,
}: {
  component: ArcEntry
  docs: ArcDocs
  text: Translate
}) {
  const t = useTranslations("component")
  // Blocks are as wide as a page, so they get more than the text column.
  const PreviewColumn = component.source.includes("/blocks/") ? WideContent : Fragment

  return (
    <>
      <DocHeader
        trail={groupsOfPath[`/components/${component.slug}`]}
        title={component.title}
        description={text(component.description)}
      >
        <p className="mt-1 text-xs text-muted-foreground">
          {t.rich(beuiComponents.includes(component) ? "sourceBeui" : "sourceArc", {
            ...textTags(),
            path: component.source,
            link: (name) => (
              <a
                href={component.page}
                className="text-link underline-offset-2 hover:underline"
              >
                {name}
              </a>
            ),
          })}
        </p>
      </DocHeader>
      <PreviewColumn>
        <Previews component={component} text={text} />
      </PreviewColumn>
      <Sounds slug={component.slug} />
      <DocSection id="when-to-use" title={t("use")}>
        <NoteList notes={docs.use} text={text} />
      </DocSection>
      <DocSection id="when-not-to-use" title={t("avoid")}>
        <NoteList notes={docs.avoid} text={text} />
      </DocSection>
      <DocSection id="api-reference" title={t("api.title")}>
        <div className="flex flex-col gap-8">
          {docs.api.map((part) => (
            <ApiTable key={part.name} part={part} text={text} />
          ))}
        </div>
      </DocSection>
      <DocSection id="accessibility" title={t("accessibility")}>
        <NoteList notes={docs.accessibility} text={text} />
      </DocSection>
    </>
  )
}

function Previews({
  component,
  text,
}: {
  component: Pick<ArcEntry, "slug" | "demos">
  text: Translate
}) {
  return demosOf(component).map(({ name, title, description }) => (
    <ComponentPreview
      key={name}
      name={name}
      // From the English title, so a link to an example works in any language.
      id={sectionId(title)}
      title={text(title)}
      description={description && text(description)}
      onCard={onCard(component.slug)}
    />
  ))
}

/** What it plays, or how to give it a sound. Nothing for what is only looked at. */
function Sounds({ slug }: { slug: string }) {
  const t = useTranslations("component.sounds")
  const matches = componentSounds[slug]
  if (!matches && !quietComponents.press.includes(slug)) {
    return null
  }

  return (
    <DocSection
      id="sounds"
      title={t("title")}
      description={t.rich(matches ? "description" : "press", textTags("/foundations/sound"))}
    >
      {matches ? (
        <div className="rounded-2xl bg-muted p-1.5">
          <SoundMatches matches={matches} className={matches.length > 1 ? "gap-x-1 @lg:grid-cols-2" : undefined} />
        </div>
      ) : (
        <CodeBlock code={`<Button data-sound="send">Send</Button>`} />
      )}
    </DocSection>
  )
}

function NoteList({ notes, text }: { notes: string[]; text: Translate }) {
  return (
    <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-foreground marker:text-faint-foreground">
      {notes.map((note) => (
        <li key={note}>
          <RichText text={text(note)} />
        </li>
      ))}
    </ul>
  )
}

function ApiTable({ part, text }: { part: ComponentApi; text: Translate }) {
  const t = useTranslations("component.api")
  // A hook's return values have no defaults, so the column is left out.
  const hasDefaults = part.props.some(([, , defaultValue]) => defaultValue)

  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-mono text-sm font-medium">{part.name}</h3>
      {part.description && (
        <p className="text-sm text-muted-foreground">
          <RichText text={text(part.description)} />
        </p>
      )}
      {/* Scrolls sideways on phones instead of squeezing the columns. */}
      <Table className="min-w-xl table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead className="w-[24%]">{t("name")}</TableHead>
            <TableHead className="w-[28%]">{t("type")}</TableHead>
            {hasDefaults && <TableHead className="w-[14%]">{t("default")}</TableHead>}
            <TableHead>{t("meaning")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {part.props.map(([prop, type, defaultValue, description]) => (
            <TableRow key={prop}>
              <TableCell className="align-top font-mono text-xs break-all whitespace-normal">
                {prop.replace("(required)", `(${t("required")})`)}
              </TableCell>
              <TableCell className="align-top whitespace-normal">
                <InlineCode>{type}</InlineCode>
              </TableCell>
              {hasDefaults && (
                <TableCell className="align-top whitespace-normal">
                  {defaultValue ? <InlineCode>{defaultValue}</InlineCode> : "—"}
                </TableCell>
              )}
              <TableCell className="align-top text-xs leading-relaxed whitespace-normal text-muted-foreground">
                <RichText text={text(description)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function ComponentPageSkeleton() {
  return (
    <div className="flex flex-col gap-3 pt-8 md:pt-9" aria-hidden="true">
      <Skeleton className="h-3 w-16" />
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-full max-w-md" />
      <Skeleton className="mt-10 h-5 w-24" />
      <Skeleton className="h-56 w-full rounded-lg" />
    </div>
  )
}
