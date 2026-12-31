import { ComparisonTable } from "@/components/arc/blocks/comparison-table/comparison-table"

export default function ComparisonTableDifferencesDemo() {
  return (
    <div className="w-full overflow-clip rounded-xl bg-background px-4 ring-1 ring-border">
      <ComparisonTable
        title="Find your plan"
        defaultDifferencesOnly
        cta={{ label: "Choose Team" }}
        columns={[
          { id: "team", name: "Team", caption: "฿350 per seat", highlight: true },
          { id: "free", name: "Free", caption: "฿0" },
        ]}
        sections={[
          {
            id: "basics",
            title: "Basics",
            rows: [
              { id: "pages", feature: "Pages", values: { team: true, free: true } },
              {
                id: "history",
                feature: "History",
                values: { team: "1 year", free: "7 days" },
              },
              { id: "guests", feature: "Guests", values: { team: true, free: false } },
            ],
          },
        ]}
      />
    </div>
  )
}
