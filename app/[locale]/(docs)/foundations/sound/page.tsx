import { getTranslations } from "next-intl/server"

import { DocHeader, DocSection, RichText, textTags } from "@/components/docs/doc-page"
import { HighlightedCodeBlock } from "@/components/docs/highlighted-code-block"
import { SoundGallery, SoundSettings } from "@/components/docs/sound-board"
import { SoundMatchList } from "@/components/docs/sound-match-list"
import { WideContent } from "@/components/docs/wide-content"
import { ClientMessages } from "@/i18n/client-messages"
import { Link } from "@/i18n/navigation"
import { quietComponents, type QuietReason } from "@/lib/docs/component-sounds"
import { getDocsText } from "@/lib/docs/docs-text"
import { navSections } from "@/lib/docs/nav"
import { pageMetadata } from "@/lib/docs/page-metadata"
import { sectionId } from "@/lib/docs/sections"
import { soundGroups, soundRules } from "@/lib/docs/sounds"

export const generateMetadata = () => pageMetadata("/foundations/sound")

const setup = `// app/layout.tsx: once, around the app and its Toaster
import { SoundProvider } from "@/components/ui/sound"

<SoundProvider>
  {children}
  <Toaster />
</SoundProvider>

// wherever people look for it
import { SoundToggle } from "@/components/ui/sound"

<SoundToggle label="Mute" />`

const use = `// A sound for one button, or none. Works in a server component too.
<Button data-sound="send">Send</Button>
<Tabs data-sound="off">…</Tabs>

// Heard each time it changes, for what ends by itself
<div data-sound-state={saved ? "success" : undefined}>…</div>

// When something happens by itself
import { chimeSound } from "@/components/beui/sounds/chime"
import { useSound } from "@/components/ui/sound"

const playDone = useSound(chimeSound)
useEffect(() => {
  if (finished) playDone()
}, [finished, playDone])`

const linkTo = Object.fromEntries(
  navSections
    .flatMap(({ links = [], folders = [] }) => [links, ...folders.map((folder) => folder.links)])
    .flat()
    .map((link) => [link.href, link])
)

const quietReasons = Object.keys(quietComponents) as QuietReason[]

export default async function SoundPage() {
  const t = await getTranslations("sound")
  const pages = await getTranslations("pages")
  const text = await getDocsText("foundations", "sound")

  return (
    <WideContent>
      <DocHeader
        trail={["foundations"]}
        title={pages("/foundations/sound.title")}
        description={t.rich("lead", textTags("https://beui.dev/sounds"))}
        className="pb-8"
      />

      <ClientMessages also={["sound"]}>
        <SoundSettings />

        {soundGroups.map(({ heading, sounds }) => (
          <DocSection key={heading} id={sectionId(heading)} title={text(heading)}>
            <SoundGallery sounds={sounds.map(({ name, usage }) => ({ name, usage: text(usage) }))} />
          </DocSection>
        ))}
      </ClientMessages>

      <DocSection id="components" title={t("match.title")} description={t("match.description")}>
        <ClientMessages also={["sound"]}>
          <SoundMatchList />
        </ClientMessages>
      </DocSection>

      <DocSection id="quiet" title={t("quiet.title")} description={t("quiet.description")}>
        <dl className="flex flex-col">
          {quietReasons.map((reason) => (
            <div key={reason} className="grid gap-2.5 border-b py-4 text-sm last:border-0 @2xl:grid-cols-[15rem_1fr] @2xl:gap-6">
              <dt className="text-foreground @2xl:pt-1">{t.rich(`quiet.reasons.${reason}`, textTags())}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {quietComponents[reason].map((slug) => {
                  const { href, title, icon: Icon } = linkTo[`/components/${slug}`]

                  return (
                    <Link
                      key={slug}
                      href={href}
                      className="inline-flex h-7 items-center gap-1.5 rounded-sm bg-muted px-2 text-xs text-soft-foreground transition-colors duration-(--press-dur) hover:bg-accent hover:text-foreground pointer-coarse:h-9"
                    >
                      <Icon className="size-3.5 shrink-0 text-icon" />
                      {title}
                    </Link>
                  )
                })}
              </dd>
            </div>
          ))}
        </dl>
      </DocSection>

      <DocSection id="usage" title={t("usage.title")} description={t.rich("usage.description", textTags())}>
        <div className="flex flex-col gap-4">
          <HighlightedCodeBlock code={setup} lang="tsx" />
          <HighlightedCodeBlock code={use} lang="tsx" />
        </div>
      </DocSection>

      <DocSection id="rules" title={t("rules")}>
        <ul className="flex max-w-2xl list-disc flex-col gap-2 pl-5 text-sm text-muted-foreground marker:text-faint-foreground">
          {soundRules.map((rule) => (
            <li key={rule}>
              <RichText text={text(rule)} />
            </li>
          ))}
        </ul>
      </DocSection>
    </WideContent>
  )
}
