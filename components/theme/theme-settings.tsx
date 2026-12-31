"use client"

import { useTranslations } from "next-intl"

import SegmentedControl from "@/components/arc/segmented-control/segmented-control"
import { AccentPicker } from "@/components/theme/accent-picker"
import { FontSelect, NeutralSelect, ThaiFontSelect } from "@/components/theme/theme-selects"
import { resetTheme, setTheme } from "@/components/theme/use-theme"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field"
import {
  radii,
  spacings,
  type RadiusId,
  type SpacingId,
  type ThemeConfig,
} from "@/lib/themes"

// Stacked under its label on a phone, the segments share the width.
const segmentedClassName =
  "@max-md/field-group:[&_button]:flex-1! @max-md/field-group:[&>*]:flex-1"

function ThemeSettings({
  theme,
  isCustomized,
}: {
  theme: ThemeConfig
  isCustomized: boolean
}) {
  const t = useTranslations("theme")

  return (
    <div className="flex flex-col gap-6">
      <FieldGroup>
        <Field orientation="responsive">
          <FieldContent>
            <FieldTitle>{t("accent.title")}</FieldTitle>
            <FieldDescription>{t("accent.description")}</FieldDescription>
          </FieldContent>
          <AccentPicker theme={theme} />
        </Field>

        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel htmlFor="theme-neutral">{t("neutral.title")}</FieldLabel>
            <FieldDescription>{t("neutral.description")}</FieldDescription>
          </FieldContent>
          <NeutralSelect theme={theme} id="theme-neutral" />
        </Field>

        <Field orientation="responsive">
          <FieldContent>
            <FieldTitle>{t("radius.title")}</FieldTitle>
            <FieldDescription>{t("radius.description")}</FieldDescription>
          </FieldContent>
          {/* Few enough to show at once: each is one click, seen right away. */}
          <SegmentedControl
            label={t("radius.title")}
            className={segmentedClassName}
            options={(Object.keys(radii) as RadiusId[]).map((value) => ({
              value,
              label: t(`radius.names.${value}`),
            }))}
            value={theme.radius}
            onValueChange={(value) => setTheme({ ...theme, radius: value as RadiusId })}
          />
        </Field>

        <Field orientation="responsive">
          <FieldContent>
            <FieldTitle>{t("spacing.title")}</FieldTitle>
            <FieldDescription>{t("spacing.description")}</FieldDescription>
          </FieldContent>
          <SegmentedControl
            label={t("spacing.title")}
            className={segmentedClassName}
            options={(Object.keys(spacings) as SpacingId[]).map((value) => ({
              value,
              label: t(`spacing.names.${value}`),
            }))}
            value={theme.spacing}
            onValueChange={(value) => setTheme({ ...theme, spacing: value as SpacingId })}
          />
        </Field>

        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel htmlFor="theme-font">{t("font.title")}</FieldLabel>
            <FieldDescription>{t("font.description")}</FieldDescription>
          </FieldContent>
          <FontSelect theme={theme} id="theme-font" />
        </Field>

        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel htmlFor="theme-thai">{t("thai.title")}</FieldLabel>
            <FieldDescription>{t("thai.description")}</FieldDescription>
          </FieldContent>
          <ThaiFontSelect theme={theme} id="theme-thai" />
        </Field>
      </FieldGroup>

      <div className="flex justify-end">
        <Button variant="outline" onClick={resetTheme} disabled={!isCustomized}>
          {t("customize.reset")}
        </Button>
      </div>
    </div>
  )
}

export { ThemeSettings }
