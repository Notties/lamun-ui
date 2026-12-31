"use client"

import * as React from "react"
import { useTranslations } from "next-intl"

import { DocSection } from "@/components/docs/doc-page"
import { WhenNear } from "@/components/docs/when-near"
import { TemplatePicker } from "@/components/theme/template-picker"
import { ThemeExport } from "@/components/theme/theme-export"
import { ThemePreview } from "@/components/theme/theme-preview"
import { ThemeSettings } from "@/components/theme/theme-settings"
import { useTheme } from "@/components/theme/use-theme"
import { findTemplate } from "@/lib/theme-vars"

// The longest part of the page by far, and the last: it comes when it's scrolled to.
const ThemeDesignDoc = React.lazy(() =>
  import("@/components/theme/theme-design-doc").then((file) => ({ default: file.ThemeDesignDoc }))
)

function ThemeCustomizer({
  cssTokens,
}: {
  /** Custom properties from app/globals.css, read on the server for DESIGN.md. */
  cssTokens: Record<string, string>
}) {
  const { theme, isCustomized } = useTheme()
  const template = findTemplate(theme)
  const t = useTranslations("theme")
  const names = useTranslations("themes")

  return (
    <>
      <DocSection
        id="templates"
        title={t("templates.title")}
        description={t("templates.description")}
      >
        <TemplatePicker theme={theme} />
      </DocSection>
      <DocSection
        id="customize"
        title={t("customize.title")}
        description={t("customize.description", {
          name: template ? names(`templates.${template.id}`) : names("custom"),
        })}
      >
        <ThemeSettings theme={theme} isCustomized={isCustomized} />
      </DocSection>
      <DocSection id="preview" title={t("preview.title")} description={t("preview.description")}>
        <ThemePreview theme={theme} />
      </DocSection>
      <DocSection id="use-this-theme" title={t("export.title")} description={t("export.description")}>
        <ThemeExport theme={theme} />
      </DocSection>
      <DocSection id="design-md" title="DESIGN.md" description={t("doc.description")}>
        {/* About as long as it gets, so the scrollbar is right from the start. */}
        <WhenNear className="h-[5700rem]">
          <ThemeDesignDoc theme={theme} cssTokens={cssTokens} />
        </WhenNear>
      </DocSection>
    </>
  )
}

export { ThemeCustomizer }
