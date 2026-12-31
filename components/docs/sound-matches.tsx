import { cn } from "cn"
import { useTranslations } from "next-intl"

import { SoundRow } from "@/components/docs/sound-row"
import type { SoundMatch } from "@/lib/docs/component-sounds"
import { soundIcons } from "@/lib/docs/sound-icons"
import type { SoundName } from "@/lib/interface-sounds"

/** A result is told by its color as well, the same as in a toast. */
const tones: Partial<Record<SoundName, string>> = {
  success: "text-success-foreground",
  warning: "text-warning-foreground",
  error: "text-destructive",
  buzz: "text-destructive",
}

/** What a component plays, and when. Each row can be heard. */
function SoundMatches({ matches, className }: { matches: SoundMatch[]; className?: string }) {
  const t = useTranslations("sound")

  return (
    <ul className={cn("grid rounded-lg bg-card p-1", className)}>
      {matches.map(([moment, sound]) => {
        const Icon = soundIcons[sound]

        return (
          <li key={`${moment} ${sound}`} className="min-w-0">
            <SoundRow
              name={sound}
              moment={t(`moments.${moment}`)}
              label={t("play", { name: sound })}
              icon={<Icon className={tones[sound] ?? "text-icon"} />}
            />
          </li>
        )
      })}
    </ul>
  )
}

export { SoundMatches }
