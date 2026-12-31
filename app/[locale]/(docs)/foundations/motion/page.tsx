import { getTranslations } from "next-intl/server"

import {
  DocHeader,
  DocSection,
  InlineCode,
  RichText,
  textTags,
} from "@/components/docs/doc-page"
import { MotionPreview } from "@/components/docs/motion-preview"
import { layoutGuide } from "@/lib/docs/design-guides"
import { getDocsText } from "@/lib/docs/docs-text"
import { motionRecipes, motionTokens } from "@/lib/docs/motion"
import { pageMetadata } from "@/lib/docs/page-metadata"
import { sectionId } from "@/lib/docs/sections"

export const generateMetadata = () => pageMetadata("/foundations/motion")

const rules = layoutGuide.find((section) => section.heading === "Motion")?.items ?? []

export default async function MotionPage() {
  const t = await getTranslations("motion")
  const pages = await getTranslations("pages")
  const text = await getDocsText("foundations", "motion")
  const groups = motionTokens.map(({ heading, tokens }) => ({
    id: sectionId(heading),
    title: text(heading),
    tokens: tokens.map((token) => ({ ...token, usage: text(token.usage) })),
  }))

  return (
    <>
      <DocHeader
        trail={["foundations"]}
        title={pages("/foundations/motion.title")}
        description={t.rich("lead", textTags("https://transitions.dev"))}
      />

      {groups.map(({ id, title, tokens }) =>
        id === "durations" || id === "easings" ? (
          <DocSection key={id} id={id} title={title} description={t(id)}>
            <MotionPreview compare={id} tokens={tokens} play={t("play")} />
          </DocSection>
        ) : (
          <DocSection key={id} id={id} title={title}>
            <div className="flex flex-col">
              {tokens.map((token) => (
                <div
                  key={token.name}
                  className="grid gap-1 border-b py-3 text-xs leading-relaxed last:border-0 sm:grid-cols-[15rem_5rem_1fr] sm:gap-6"
                >
                  <p className="font-mono text-sm text-foreground">{token.name}</p>
                  <p className="text-muted-foreground">
                    {token.utility ? <InlineCode>{token.value}</InlineCode> : token.value}
                  </p>
                  <p className="text-muted-foreground">
                    {token.usage}
                    {token.utility && (
                      <>
                        {" · "}
                        <InlineCode>{token.utility}</InlineCode>
                      </>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </DocSection>
        )
      )}

      <DocSection
        id="transitions"
        title={t("transitions.title")}
        description={t("transitions.description")}
      >
        <div className="flex flex-col">
          {motionRecipes.map((recipe) => (
            <div
              key={recipe.name}
              className="grid gap-1 border-b py-4 last:border-0 sm:grid-cols-[13rem_1fr] sm:gap-6"
            >
              <div className="text-xs leading-relaxed">
                <p className="text-sm font-medium text-foreground">{text(recipe.name)}</p>
                <p className="text-muted-foreground">{recipe.usedBy.join(", ")}</p>
              </div>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <p>{text(recipe.summary)}</p>
                <p className="flex flex-wrap gap-1.5">
                  {recipe.variables.map(([name, value]) => (
                    <InlineCode key={name}>
                      {name}: {value}
                    </InlineCode>
                  ))}
                </p>
              </div>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="rules" title={t("rules")}>
        <ul className="flex max-w-2xl list-disc flex-col gap-2 pl-5 text-sm text-muted-foreground marker:text-faint-foreground">
          {rules.map((rule) => (
            <li key={rule}>
              <RichText text={text(rule)} />
            </li>
          ))}
        </ul>
      </DocSection>
    </>
  )
}
