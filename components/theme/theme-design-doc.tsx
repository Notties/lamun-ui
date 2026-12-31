"use client"

import * as React from "react"
import { CopyIcon, DownloadMinimalisticIcon } from "@solar-icons/react/linear"
import { useTranslations } from "next-intl"

import { CodeBlock } from "@/components/docs/code-block"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "@/components/ui/toast"
import {
  designDoc,
  designDocToMarkdown,
  includeEverything,
  type DesignBlock,
  type DesignInclude,
  type DesignSection,
  type DesignTable,
} from "@/lib/design-doc"
import type { ThemeConfig } from "@/lib/themes"

const parts = Object.keys(includeEverything) as (keyof DesignInclude)[]

function downloadFile(name: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: "text/markdown;charset=utf-8" }))
  const link = document.createElement("a")
  link.href = url
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 0)
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-sm bg-subtle px-1 py-0.5 font-mono text-xs text-foreground">
      {children}
    </code>
  )
}

/** Text with `code` spans in backticks, as the document is written. */
function Note({ text }: { text: string }) {
  return (
    <>
      {text
        .split("`")
        .map((part, index) => (index % 2 === 1 ? <Code key={index}>{part}</Code> : part))}
    </>
  )
}

function DocTable({ table }: { table: DesignTable }) {
  // Fixed columns, so the tables of a part line up.
  const widths =
    table.columns[0] === "Component" ? ["w-[22%]", "w-[34%]"] : ["w-[36%]", "w-[30%]"]

  return (
    <div className="flex flex-col gap-2">
      <h5 className="text-sm font-medium">{table.heading}</h5>
      <Table className="table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead className={widths[0]}>{table.columns[0]}</TableHead>
            <TableHead className={widths[1]}>{table.columns[1]}</TableHead>
            <TableHead>{table.columns[2]}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {table.rows.map((row) => (
            <TableRow key={row.name}>
              <TableCell
                className={
                  table.nameIsCode
                    ? "font-mono text-xs break-all whitespace-normal"
                    : "font-medium whitespace-normal"
                }
              >
                {row.name}
              </TableCell>
              <TableCell className="whitespace-normal">
                <span className="flex items-center gap-2 font-mono text-xs break-all">
                  {row.color && (
                    <span
                      aria-hidden="true"
                      className="size-4 shrink-0 rounded-sm ring-1 ring-foreground/10"
                      style={{ background: row.value }}
                    />
                  )}
                  <span>
                    <Note text={row.value} />
                  </span>
                </span>
              </TableCell>
              <TableCell className="text-xs leading-relaxed whitespace-normal text-muted-foreground">
                <Note text={row.use} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm marker:text-faint-foreground">
      {items.map((item) => (
        <li key={item}>
          <Note text={item} />
        </li>
      ))}
    </ul>
  )
}

function Block({ block }: { block: DesignBlock }) {
  const label = "label" in block && block.label && (
    <p className="text-xs font-medium text-muted-foreground">{block.label}</p>
  )
  switch (block.type) {
    case "text":
      return (
        <p className="text-sm leading-relaxed">
          <Note text={block.text} />
        </p>
      )
    case "list":
      return (
        <div className="flex flex-col gap-1.5">
          {label}
          <Bullets items={block.items} />
        </div>
      )
    case "grid":
      return (
        <div className="flex flex-col gap-1.5">
          {label}
          <Table>
            <TableHeader>
              <TableRow>
                {block.columns.map((column) => (
                  <TableHead key={column}>{column}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {block.rows.map((row) => (
                <TableRow key={row.join("|")}>
                  {row.map((value, index) => (
                    <TableCell
                      key={index}
                      className="text-xs leading-relaxed whitespace-normal"
                    >
                      <Note text={value} />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )
    case "code":
      return <CodeBlock code={block.code} />
  }
}

function Section({ section }: { section: DesignSection }) {
  return (
    // Only the ones in sight are laid out: there's one for every component. The
    // others count as the average one until they've been seen.
    <div className="flex flex-col gap-3 [contain-intrinsic-size:auto_84rem] [content-visibility:auto]">
      <h5 className="text-sm font-medium">{section.heading}</h5>
      {section.blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  )
}

// The theme, and the parts of the design system picked under Include, as a
// document: rendered, or as the Markdown to copy or download. Both come from
// designDoc(), so they always match. The document is in English in every
// language: it's for code and AI assistants.
function ThemeDesignDoc({
  theme,
  cssTokens,
}: {
  theme: ThemeConfig
  cssTokens: Record<string, string>
}) {
  const [include, setInclude] = React.useState<DesignInclude>(includeEverything)
  // It's long, so it follows once the page itself shows the new theme.
  const doc = designDoc(React.useDeferredValue(theme), {
    include: React.useDeferredValue(include),
    cssTokens,
  })
  const markdown = designDocToMarkdown(doc)
  const t = useTranslations("theme.doc")

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(markdown)
      toast.success(t("copied"))
    } catch {
      toast.error(t("failed"))
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div
        role="group"
        aria-label={t("include")}
        className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
      >
        <span className="text-muted-foreground">{t("include")}</span>
        <div className="flex items-center gap-2">
          <Checkbox id="design-include-tokens" checked disabled />
          <Label htmlFor="design-include-tokens" className="font-normal">
            {t("tokens")}
          </Label>
        </div>
        {parts.map((key) => (
          <div key={key} className="flex items-center gap-2">
            <Checkbox
              id={`design-include-${key}`}
              checked={include[key]}
              onCheckedChange={(checked) =>
                setInclude((current) => ({ ...current, [key]: checked === true }))
              }
            />
            <Label htmlFor={`design-include-${key}`} className="font-normal">
              {t(`parts.${key}`)}
            </Label>
          </div>
        ))}
      </div>

      <Tabs defaultValue="preview" className="gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList variant="line">
            <TabsTrigger value="preview">{t("preview")}</TabsTrigger>
            <TabsTrigger value="markdown">Markdown</TabsTrigger>
          </TabsList>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={copy}>
              <CopyIcon data-icon="inline-start" />
              {t("copy")}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => downloadFile("DESIGN.md", markdown)}
            >
              <DownloadMinimalisticIcon data-icon="inline-start" />
              {t("download")}
            </Button>
          </div>
        </div>

        <TabsContent value="preview">
          <article lang="en" className="flex flex-col gap-8 rounded-xl p-5 ring-1 ring-border">
            <header className="flex flex-col gap-1.5">
              <h3 className="text-xl font-medium tracking-tight">{doc.title}</h3>
              <p className="text-sm">{doc.summary}</p>
              <p className="text-sm text-muted-foreground">{doc.note}</p>
            </header>
            {doc.parts.map((part) => (
              <section key={part.heading} className="flex flex-col gap-5">
                <h4 className="border-b pb-2 text-lg font-medium">{part.heading}</h4>
                {part.tables.map((table) => (
                  <DocTable key={table.heading} table={table} />
                ))}
                {part.bullets && <Bullets items={part.bullets} />}
                {part.sections?.map((section) => (
                  <Section key={section.heading} section={section} />
                ))}
              </section>
            ))}
          </article>
        </TabsContent>
        <TabsContent value="markdown">
          <CodeBlock code={markdown} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

export { ThemeDesignDoc }
