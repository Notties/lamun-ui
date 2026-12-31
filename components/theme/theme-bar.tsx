"use client"

import { AccentPicker } from "@/components/theme/accent-picker"
import {
  FontSelect,
  NeutralSelect,
  RadiusSelect,
  SpacingSelect,
  ThaiFontSelect,
} from "@/components/theme/theme-selects"
import type { ThemeConfig } from "@/lib/themes"

// The theme settings in one row, pinned under the docs header (h-13) while the
// preview scrolls, so a change and its effect are on screen together. It
// scrolls sideways when the row is wider than the page.
function ThemeBar({ theme }: { theme: ThemeConfig }) {
  return (
    // px-1 keeps the selected swatch's ring inside the scroll box; the
    // scrollbar is hidden, the row scrolls by swipe or trackpad.
    <div className="sticky top-13 z-5 flex items-center gap-4 overflow-x-auto scroll-px-2 border-b bg-background px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="shrink-0">
        <AccentPicker theme={theme} />
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <NeutralSelect theme={theme} size="sm" showLabel />
        <RadiusSelect theme={theme} size="sm" showLabel />
        <SpacingSelect theme={theme} size="sm" showLabel />
        <FontSelect theme={theme} size="sm" showLabel />
        <ThaiFontSelect theme={theme} size="sm" showLabel />
      </div>
    </div>
  )
}

export { ThemeBar }
