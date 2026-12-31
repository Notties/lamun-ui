"use client"

import { cn } from "cn"
import { useTranslations } from "next-intl"

import { setTheme } from "@/components/theme/use-theme"
import { resolveTheme, sameTheme } from "@/lib/theme-vars"
import { themeTemplates, type ThemeConfig } from "@/lib/themes"

function TemplatePicker({ theme }: { theme: ThemeConfig }) {
  const names = useTranslations("themes.templates")
  const about = useTranslations("theme.templates.about")

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {themeTemplates.map((template) => {
        const active = sameTheme(template.config, theme)

        return (
          <button
            key={template.id}
            type="button"
            aria-pressed={active}
            onClick={() => setTheme(template.config)}
            className={cn(
              "flex flex-col gap-2 rounded-xl border p-1.5 text-left transition-[border-color] duration-(--press-dur) hover:border-input",
              active && "border-ring ring-1 ring-ring hover:border-ring"
            )}
          >
            <TemplateSwatch config={template.config} />
            <span className="px-1 pb-1">
              <span className="block text-sm font-medium">{names(template.id)}</span>
              <span className="block text-xs text-muted-foreground">
                {about(template.id)}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

// A tiny workspace drawn with the template's own variables, so it previews the
// template without changing the rest of the page.
function TemplateSwatch({ config }: { config: ThemeConfig }) {
  return (
    <span
      aria-hidden="true"
      style={resolveTheme(config) as React.CSSProperties}
      className="flex h-20 overflow-hidden rounded-lg bg-background font-sans ring-1 ring-border"
    >
      <span className="flex w-2/5 flex-col gap-1.5 bg-sidebar p-2">
        <span className="h-1.5 w-3/4 rounded-full bg-sidebar-foreground/40" />
        <span className="h-1.5 w-1/2 rounded-full bg-sidebar-foreground/25" />
        <span className="h-1.5 w-2/3 rounded-full bg-sidebar-foreground/25" />
      </span>
      <span className="flex flex-1 flex-col justify-between p-2">
        <span className="text-base leading-none font-medium text-foreground">
          Aa
        </span>
        <span className="flex items-center gap-1">
          <span className="h-4 w-8 rounded-md bg-primary" />
          <span className="h-4 w-5 rounded-md ring-1 ring-input ring-inset" />
        </span>
      </span>
    </span>
  )
}

export { TemplatePicker }
