import * as React from "react"

import { WideContent } from "@/components/docs/wide-content"
import { ThemeBar } from "@/components/theme/theme-bar"
import type { ThemeConfig } from "@/lib/themes"

const ComponentsShowcase = React.lazy(() =>
  import("@/components/theme/showcase/components").then((file) => ({ default: file.ComponentsShowcase }))
)

// Every component in the live theme, under a bar of theme settings.
function ThemePreview({ theme }: { theme: ThemeConfig }) {
  return (
    <WideContent size="screen" className="flex flex-col gap-4">
      <ThemeBar theme={theme} />
      <React.Suspense fallback={<div className="h-[46rem]" />}>
        <ComponentsShowcase />
      </React.Suspense>
    </WideContent>
  )
}

export { ThemePreview }
