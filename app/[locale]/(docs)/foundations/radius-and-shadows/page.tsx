import { cn } from "cn"
import { getTranslations } from "next-intl/server"

import { DocHeader, DocSection, textTags } from "@/components/docs/doc-page"
import { getDocsText } from "@/lib/docs/docs-text"
import { shadows, sizeAt, sizing } from "@/lib/docs/foundations"
import { pageMetadata } from "@/lib/docs/page-metadata"
import { defaultTheme, spacings } from "@/lib/themes"

export const generateMetadata = () => pageMetadata("/foundations/radius-and-shadows")

// Sizes at the default (Arc) radius, whose steps are Arc's own; the other
// radii are multiples of one base (lib/themes.ts).
const radii = [
  { className: "rounded-sm", size: "8px" },
  { className: "rounded-md", size: "14px" },
  { className: "rounded-lg", size: "20px" },
  { className: "rounded-xl", size: "20px" },
  { className: "rounded-2xl", size: "24px" },
  { className: "rounded-full" },
] as const

export default async function RadiusAndShadowsPage() {
  const t = await getTranslations("radius")
  const pages = await getTranslations("pages")
  const text = await getDocsText("foundations", "radius-and-shadows")
  const spacing = spacings[defaultTheme.spacing].value

  return (
    <>
      <DocHeader
        trail={["foundations"]}
        title={pages("/foundations/radius-and-shadows.title")}
        description={t("lead")}
      />

      <DocSection
        id="radius"
        title={t("radius.title")}
        description={t.rich("radius.description", textTags("/theme"))}
      >
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-6">
          {radii.map((radius) => (
            <div key={radius.className} className="flex flex-col gap-2">
              <div
                className={cn(
                  "h-16 bg-secondary ring-1 ring-input ring-inset",
                  radius.className
                )}
              />
              <div className="text-xs leading-relaxed">
                <p className="font-mono text-foreground">{radius.className}</p>
                <p className="text-muted-foreground">
                  {"size" in radius ? radius.size : t("radius.round")}
                </p>
                <p className="text-muted-foreground">{t(`radius.uses.${radius.className}`)}</p>
              </div>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="shadows" title={t("shadows.title")} description={t("shadows.description")}>
        <div className="grid gap-6 rounded-lg bg-muted p-6 sm:grid-cols-2 sm:p-8">
          {shadows.map((shadow) => (
            <div key={shadow.className} className="flex flex-col gap-3">
              <div
                className={cn("h-24 rounded-xl bg-popover", shadow.className)}
              />
              <div className="text-xs leading-relaxed">
                <p className="font-mono text-foreground">{shadow.className}</p>
                <p className="text-muted-foreground">{text(shadow.usage)}</p>
              </div>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="overlay"
        title={t("overlay.title")}
        description={t.rich("overlay.description", textTags())}
      >
        <div className="relative h-36 overflow-hidden rounded-lg bg-muted ring-1 ring-border">
          <div className="flex flex-col gap-2 p-4">
            <div className="h-3 w-1/3 rounded-sm bg-secondary" />
            <div className="h-3 w-2/3 rounded-sm bg-secondary" />
            <div className="h-3 w-1/2 rounded-sm bg-secondary" />
          </div>
          <div className="absolute inset-0 bg-overlay" />
          <div className="absolute top-1/2 left-1/2 h-20 w-48 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-popover shadow-dialog" />
        </div>
      </DocSection>

      <DocSection id="sizing" title={t("sizing.title")} description={t("sizing.description")}>
        <div className="flex flex-col">
          {sizing.map((entry) => (
            <div
              key={entry.name}
              className="grid grid-cols-[1fr_auto] gap-x-4 border-b py-2.5 text-sm last:border-0 sm:grid-cols-[10rem_6rem_1fr]"
            >
              <span className="font-medium">{text(entry.name)}</span>
              <span className="text-right text-muted-foreground sm:text-left">
                {sizeAt(entry.units, spacing)}
              </span>
              <span className="col-span-2 text-xs text-muted-foreground sm:col-span-1 sm:text-sm">
                <span className="font-mono">{entry.className}</span> ·{" "}
                {text(entry.usage).replace(/`/g, "")}
                {entry.touch && `; ${t("sizing.touch", { size: sizeAt(entry.touch, spacing) })}`}
              </span>
            </div>
          ))}
        </div>
      </DocSection>
    </>
  )
}
