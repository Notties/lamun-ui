"use client"

import {
  AltArrowDownIcon,
  CheckIcon,
  PaintBrushIcon,
} from "@solar-icons/react/linear"
import { useTranslations } from "next-intl"

import { setTheme, useTheme } from "@/components/theme/use-theme"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Link } from "@/i18n/navigation"
import { findTemplate, resolveAccent } from "@/lib/theme-vars"
import { neutrals, themeTemplates } from "@/lib/themes"

function AccentDot({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="size-3.5 shrink-0 rounded-full ring-1 ring-foreground/10"
      style={{ background: color }}
    />
  )
}

// The current theme, and a menu to switch templates from any page. Picking
// one applies it everywhere, like the theme page.
function ThemeSwitcher() {
  const { theme } = useTheme()
  const t = useTranslations("themes")
  const current = findTemplate(theme)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          aria-label={t("label")}
          // A phone has room for the dot alone, and a very narrow one not even
          // for that; the menu leads to the Theme page.
          className="font-normal max-[22rem]:hidden max-sm:aspect-square max-sm:px-0 sm:pr-2.5"
        >
          {/* The live accent, already right on first paint (the theme script
              sets --primary before React loads). */}
          <AccentDot color="var(--primary)" />
          <span className="max-w-32 truncate max-sm:hidden">
            {current ? t(`templates.${current.id}`) : t("custom")}
          </span>
          <AltArrowDownIcon className="size-3.5 text-icon max-sm:hidden" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{t("label")}</DropdownMenuLabel>
        {themeTemplates.map((template) => (
          <DropdownMenuItem
            key={template.id}
            onSelect={() => setTheme(template.config)}
          >
            <AccentDot
              color={
                resolveAccent(
                  template.config.accent,
                  neutrals[template.config.neutral].foreground
                ).color
              }
            />
            {t(`templates.${template.id}`)}
            {current?.id === template.id && <CheckIcon className="ml-auto" />}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/theme">
            <PaintBrushIcon />
            {t("customize")}
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { ThemeSwitcher }
