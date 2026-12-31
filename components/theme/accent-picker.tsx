"use client"

import * as React from "react"
import { CheckIcon } from "@solar-icons/react/linear"
import { useTranslations } from "next-intl"

import { setTheme } from "@/components/theme/use-theme"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  contrastRatio,
  isHexColor,
  normalizeHex,
  resolveAccent,
} from "@/lib/theme-vars"
import { accents, neutrals, type AccentId, type ThemeConfig } from "@/lib/themes"

const swatchClassName =
  "flex size-6 shrink-0 items-center justify-center rounded-full ring-offset-2 ring-offset-background transition-shadow hover:ring-2 hover:ring-input aria-pressed:ring-2 aria-pressed:ring-foreground/60"

const rainbow =
  "conic-gradient(from 180deg, #e03e3e, #d9730d, #cb912f, #448361, #2383e2, #9065b0, #c14c8a, #e03e3e)"

function AccentPicker({ theme }: { theme: ThemeConfig }) {
  const t = useTranslations("theme.accent.names")
  const isCustom = !Object.hasOwn(accents, theme.accent)

  return (
    <div className="flex flex-wrap items-center gap-1.5 @md/field-group:shrink-0 @md/field-group:flex-nowrap">
      {(Object.keys(accents) as AccentId[]).map((id) => {
        const accent = accents[id]
        const selected = theme.accent === id

        return (
          <button
            key={id}
            type="button"
            title={t(id)}
            aria-label={t(id)}
            aria-pressed={selected}
            onClick={() => setTheme({ ...theme, accent: id })}
            className={swatchClassName}
            style={{ background: accent.color }}
          >
            {selected && (
              <CheckIcon
                className="size-3.5"
                strokeWidth={2.5}
                style={{ color: accent.foreground }}
              />
            )}
          </button>
        )
      })}
      <CustomAccent theme={theme} selected={isCustom} />
    </div>
  )
}

function CustomAccent({
  theme,
  selected,
}: {
  theme: ThemeConfig
  selected: boolean
}) {
  const t = useTranslations("theme.accent")
  const accent = resolveAccent(theme.accent, neutrals[theme.neutral].foreground)
  // What's typed in the hex field; the theme only updates once it's valid.
  const [draft, setDraft] = React.useState<string | null>(null)
  const ratio = contrastRatio(accent.color, accent.foreground)

  function update(value: string) {
    setDraft(value)
    if (isHexColor(value)) {
      setTheme({ ...theme, accent: normalizeHex(value) })
    }
  }

  return (
    <Popover onOpenChange={() => setDraft(null)}>
      <PopoverTrigger asChild>
        <button
          type="button"
          title={t("custom")}
          aria-label={t("custom")}
          aria-pressed={selected}
          className={swatchClassName}
          style={{ background: selected ? accent.color : rainbow }}
        >
          {selected && (
            <CheckIcon
              className="size-3.5"
              strokeWidth={2.5}
              style={{ color: accent.foreground }}
            />
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64">
        <PopoverHeader>
          <PopoverTitle>{t("customTitle")}</PopoverTitle>
          <PopoverDescription>{t("customDescription")}</PopoverDescription>
        </PopoverHeader>
        <div className="flex items-center gap-2">
          <input
            type="color"
            aria-label={t("pick")}
            value={accent.color}
            onChange={(event) => update(event.target.value)}
            className="h-9.5 w-11 shrink-0 cursor-pointer rounded-md border border-input bg-transparent p-1 [&::-webkit-color-swatch]:rounded-sm [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0"
          />
          <Input
            aria-label={t("hex")}
            value={draft ?? accent.color}
            onChange={(event) => update(event.target.value)}
            spellCheck={false}
            className="font-mono"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          {t("contrast", { ratio: ratio.toFixed(1) })} ·{" "}
          {ratio >= 4.5 ? t("passes") : ratio >= 3 ? t("largeOnly") : t("tooLow")}
        </p>
      </PopoverContent>
    </Popover>
  )
}

export { AccentPicker }
