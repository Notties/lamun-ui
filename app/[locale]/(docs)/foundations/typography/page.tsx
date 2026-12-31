import { cn } from "cn"
import { getTranslations } from "next-intl/server"

import { DocHeader, DocSection, textTags } from "@/components/docs/doc-page"
import { getDocsText } from "@/lib/docs/docs-text"
import { typeScale as scale } from "@/lib/docs/foundations"
import { pageMetadata } from "@/lib/docs/page-metadata"

export const generateMetadata = () => pageMetadata("/foundations/typography")

const weights = [
  { weight: 400, className: "font-normal" },
  { weight: 500, className: "font-medium" },
  { weight: 600, className: "font-medium" },
  { weight: 700, className: "font-medium" },
]

export default async function TypographyPage() {
  const t = await getTranslations("typography")
  const pages = await getTranslations("pages")
  const text = await getDocsText("foundations", "typography")

  return (
    <>
      <DocHeader
        trail={["foundations"]}
        title={pages("/foundations/typography.title")}
        description={t("lead")}
      />

      <DocSection id="families" title={t("families.title")}>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg p-4 ring-1 ring-border">
            <p className="text-3xl font-medium">Aa กข</p>
            <p className="mt-3 text-sm font-medium">Sans</p>
            <p className="text-xs text-muted-foreground">
              {t.rich("families.sans", textTags())}
            </p>
          </div>
          <div className="rounded-lg p-4 ring-1 ring-border">
            <p className="font-mono text-3xl">Aa 01</p>
            <p className="mt-3 text-sm font-medium">Mono</p>
            <p className="text-xs text-muted-foreground">
              {t.rich("families.mono", textTags())}
            </p>
          </div>
        </div>
      </DocSection>

      <DocSection id="scale" title={t("scale.title")} description={t("scale.description")}>
        <div className="flex flex-col">
          {scale.map((style) => (
            <div
              key={style.name}
              className="grid gap-1 border-b py-4 last:border-0 sm:grid-cols-[9rem_1fr] sm:gap-6"
            >
              <div className="text-xs leading-relaxed">
                <p className="text-sm font-medium text-foreground">
                  {text(style.name)}
                </p>
                <p className="text-muted-foreground">{style.spec}</p>
                <p className="font-mono text-muted-foreground">
                  {style.className}
                </p>
              </div>
              <div className="min-w-0">
                <p className={cn("truncate text-foreground", style.className)}>
                  {style.sample}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {text(style.usage)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="thai" title={t("thai.title")} description={t("thai.description")}>
        <div className="flex flex-col gap-4 rounded-lg p-5 ring-1 ring-border">
          <p className="text-title font-heading">ระบบออกแบบสำหรับทีม</p>
          <p className="text-base">
            ผู้ใหญ่หาผ้าใหม่ ให้สะใภ้ใช้คล้องคอ — Design system ที่ใช้ได้ทั้งภาษาไทยและ
            English ในบรรทัดเดียวกัน
          </p>
          <p className="text-sm text-muted-foreground">
            ตั้งค่าธีมสำหรับอุปกรณ์นี้ · Choose a theme for this device
          </p>
        </div>
      </DocSection>

      <DocSection id="weights" title={t("weights")}>
        <div className="grid gap-2 sm:grid-cols-2">
          {weights.map((item) => (
            <div
              key={item.weight}
              className="flex items-baseline justify-between gap-4 border-b py-2"
            >
              <span className={cn("text-lg", item.className)}>
                Notes บันทึก
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {item.weight} · {item.className}
              </span>
            </div>
          ))}
        </div>
      </DocSection>
    </>
  )
}
