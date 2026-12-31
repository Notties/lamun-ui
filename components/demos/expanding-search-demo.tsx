"use client"

import { ExpandingSearch } from "@/components/arc/expanding-search/expanding-search"

export default function ExpandingSearchDemo() {
  return (
    <ExpandingSearch
      label="Search projects and docs"
      items={[
        { id: "p1", title: "Arc website", group: "Projects", meta: "Updated today" },
        { id: "p2", title: "Mobile app", group: "Projects", meta: "Updated Monday" },
        { id: "d1", title: "Motion tokens", group: "Docs", keywords: ["spring"] },
      ]}
      onSelect={() => {}}
    />
  )
}
