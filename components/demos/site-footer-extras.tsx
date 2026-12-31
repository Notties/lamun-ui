"use client"

import { LayersIcon } from "@solar-icons/react/linear"

import { SiteFooter } from "@/components/arc/blocks/site-footer/site-footer"

export default function SiteFooterExtrasDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <SiteFooter
        brand={{ name: "Northwind", mark: <LayersIcon className="size-5" /> }}
        year={2026}
        columns={[
          { title: "Product", links: [{ label: "Features" }, { label: "Pricing" }] },
          { title: "Company", links: [{ label: "About" }, { label: "Contact" }] },
        ]}
        newsletter={{
          title: "Monthly notes",
          description: "What we shipped, once a month.",
          onSubscribe: () => {},
        }}
        status={{ label: "All systems normal", tone: "success" }}
      />
    </div>
  )
}
