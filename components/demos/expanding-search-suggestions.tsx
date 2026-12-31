import { ExpandingSearch } from "@/components/arc/expanding-search/expanding-search"

const recent = [
  { id: "r1", title: "Pricing page", meta: "Opened yesterday" },
  { id: "r2", title: "Onboarding", meta: "Opened Monday" },
]

export default function ExpandingSearchSuggestionsDemo() {
  return (
    <ExpandingSearch
      label="Search pages"
      placeholder="Page name"
      anchor="start"
      expandedWidth={280}
      suggestions={recent}
      suggestionsLabel="Recently opened"
      items={[...recent, { id: "p3", title: "Release notes" }]}
    />
  )
}
