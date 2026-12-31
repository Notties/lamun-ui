"use client"

import { useTranslations } from "next-intl"

import { setTheme } from "@/components/theme/use-theme"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  fonts,
  neutrals,
  radii,
  spacings,
  thaiFonts,
  type FontId,
  type NeutralId,
  type RadiusId,
  type SpacingId,
  type ThaiFontId,
  type ThemeConfig,
} from "@/lib/themes"

type ThemeSelectProps = {
  theme: ThemeConfig
  id?: string
  size?: "sm" | "default"
  /**
   * Name the setting inside the trigger ("Radius 8px"), for places without a
   * visible label, like the theme bar.
   */
  showLabel?: boolean
}

function ThemeSelectTrigger({
  id,
  size,
  label,
  showLabel,
  children,
}: Omit<ThemeSelectProps, "theme"> & {
  label: string
  children?: React.ReactNode
}) {
  return (
    <SelectTrigger
      id={id}
      size={size}
      aria-label={showLabel ? label : undefined}
      className={showLabel ? undefined : "w-44"}
    >
      {/* With children undefined (not false), the trigger shows the selected item. */}
      <SelectValue>{children}</SelectValue>
    </SelectTrigger>
  )
}

function TriggerLabel({ children }: { children: React.ReactNode }) {
  return <span className="text-muted-foreground">{children}</span>
}

function NeutralDot({ id }: { id: NeutralId }) {
  return (
    <span
      aria-hidden="true"
      className="size-4 shrink-0 rounded-full ring-1 ring-foreground/10"
      style={{
        // The mid gray carries the tint; the darkest one looks black in all.
        background: `linear-gradient(135deg, ${neutrals[id].muted} 50%, ${neutrals[id].icon} 50%)`,
      }}
    />
  )
}

function NeutralSelect({ theme, id, size, showLabel = false }: ThemeSelectProps) {
  const t = useTranslations("theme.neutral")

  return (
    <Select
      value={theme.neutral}
      onValueChange={(value) => setTheme({ ...theme, neutral: value as NeutralId })}
    >
      <ThemeSelectTrigger id={id} size={size} label={t("title")} showLabel={showLabel}>
        {showLabel ? (
          <>
            <TriggerLabel>{t("short")}</TriggerLabel>
            <NeutralDot id={theme.neutral} />
            {t(`names.${theme.neutral}`)}
          </>
        ) : undefined}
      </ThemeSelectTrigger>
      <SelectContent align="end">
        {(Object.keys(neutrals) as NeutralId[]).map((key) => (
          <SelectItem key={key} value={key}>
            <NeutralDot id={key} />
            {t(`names.${key}`)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function RadiusSelect({ theme, id, size, showLabel = false }: ThemeSelectProps) {
  const t = useTranslations("theme.radius")

  return (
    <Select
      value={theme.radius}
      onValueChange={(value) => setTheme({ ...theme, radius: value as RadiusId })}
    >
      <ThemeSelectTrigger id={id} size={size} label={t("title")} showLabel={showLabel}>
        {showLabel ? (
          <>
            <TriggerLabel>{t("short")}</TriggerLabel>
            {radii[theme.radius].value}px
          </>
        ) : undefined}
      </ThemeSelectTrigger>
      <SelectContent align="end">
        {(Object.keys(radii) as RadiusId[]).map((key) => (
          <SelectItem key={key} value={key}>
            {t(`names.${key}`)}
            <span className="text-muted-foreground">{radii[key].value}px</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function SpacingSelect({ theme, id, size, showLabel = false }: ThemeSelectProps) {
  const t = useTranslations("theme.spacing")

  return (
    <Select
      value={theme.spacing}
      onValueChange={(value) => setTheme({ ...theme, spacing: value as SpacingId })}
    >
      {/* The name alone: "Comfortable 4.5px" is too wide for the trigger. */}
      <ThemeSelectTrigger id={id} size={size} label={t("title")} showLabel={showLabel}>
        {showLabel && <TriggerLabel>{t("title")}</TriggerLabel>}
        {t(`names.${theme.spacing}`)}
      </ThemeSelectTrigger>
      <SelectContent align="end">
        {(Object.keys(spacings) as SpacingId[]).map((key) => (
          <SelectItem key={key} value={key}>
            {t(`names.${key}`)}
            <span className="text-muted-foreground">{spacings[key].value}px</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function FontSelect({ theme, id, size, showLabel = false }: ThemeSelectProps) {
  const t = useTranslations("theme.font")

  return (
    <Select
      value={theme.font}
      onValueChange={(value) => setTheme({ ...theme, font: value as FontId })}
    >
      <ThemeSelectTrigger id={id} size={size} label={t("title")} showLabel={showLabel}>
        {showLabel ? (
          <>
            <TriggerLabel>{t("title")}</TriggerLabel>
            {t(`names.${theme.font}`)}
          </>
        ) : undefined}
      </ThemeSelectTrigger>
      <SelectContent align="end">
        {(Object.keys(fonts) as FontId[]).map((key) => (
          <SelectItem key={key} value={key} style={{ fontFamily: fonts[key].stack }}>
            {t(`names.${key}`)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function ThaiFontSelect({ theme, id, size, showLabel = false }: ThemeSelectProps) {
  const t = useTranslations("theme.thai")

  return (
    <Select
      value={theme.thai}
      onValueChange={(value) => setTheme({ ...theme, thai: value as ThaiFontId })}
    >
      <ThemeSelectTrigger id={id} size={size} label={t("title")} showLabel={showLabel}>
        {showLabel && <TriggerLabel>{t("title")}</TriggerLabel>}
        {thaiFonts[theme.thai].name}
      </ThemeSelectTrigger>
      <SelectContent align="end">
        {(Object.keys(thaiFonts) as ThaiFontId[]).map((key) => (
          <SelectItem key={key} value={key}>
            {thaiFonts[key].name}
            {/* Enough letters to compare: ones with and without loops, and marks above and below. */}
            <span lang="th" className="text-muted-foreground" style={{ fontFamily: thaiFonts[key].stack }}>
              ใบที่รออนุมัติ
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export { FontSelect, NeutralSelect, RadiusSelect, SpacingSelect, ThaiFontSelect }
