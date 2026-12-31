import { useTranslations } from "next-intl"

import { CodeBlock } from "@/components/docs/code-block"
import { textTags } from "@/components/docs/doc-page"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { themeToConfigSnippet, themeToCss } from "@/lib/theme-vars"
import type { ThemeConfig } from "@/lib/themes"

function ThemeExport({ theme }: { theme: ThemeConfig }) {
  const t = useTranslations("theme.export")

  return (
    <Tabs defaultValue="config" className="gap-4">
      <TabsList variant="line">
        <TabsTrigger value="config">{t("config")}</TabsTrigger>
        <TabsTrigger value="css">CSS</TabsTrigger>
      </TabsList>
      <TabsContent value="config" className="flex flex-col gap-3">
        <p className="text-muted-foreground">{t.rich("configHint", textTags())}</p>
        <CodeBlock code={themeToConfigSnippet(theme)} />
      </TabsContent>
      <TabsContent value="css" className="flex flex-col gap-3">
        <p className="text-muted-foreground">{t("cssHint")}</p>
        <CodeBlock code={themeToCss(theme)} />
      </TabsContent>
    </Tabs>
  )
}

export { ThemeExport }
