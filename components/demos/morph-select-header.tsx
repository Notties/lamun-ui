import { MorphSelect } from "@/components/arc/morph-select/morph-select"

export default function MorphSelectHeaderDemo() {
  return (
    <div className="flex w-full max-w-md items-center justify-between gap-4 rounded-lg p-3 pl-4 ring-1 ring-border">
      <p className="text-sm font-medium">Sales</p>
      <MorphSelect
        hideLabel
        label="Period"
        align="end"
        panelWidth={200}
        className="w-36"
        defaultValue="week"
        items={[
          { value: "today", label: "Today" },
          { value: "week", label: "This week" },
          { value: "month", label: "This month" },
          { value: "year", label: "This year" },
        ]}
      />
    </div>
  )
}
