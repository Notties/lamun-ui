import { LayersIcon } from "@solar-icons/react/linear"

import { SiteFooter } from "@/components/arc/blocks/site-footer/site-footer"

export default function SiteFooterRowDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <SiteFooter
        variant="minimal"
        year={2026}
        brand={{ name: "Harbour", mark: <LayersIcon className="size-5" /> }}
        tagline="Paper, pens and patience."
        links={[{ label: "Shop" }, { label: "Branches" }, { label: "Help" }]}
        status={{
          label: "Card payments are slow",
          tone: "warning",
          href: "#site-footer",
        }}
        socials={[{ label: "Instagram", external: true }]}
      />
    </div>
  )
}
