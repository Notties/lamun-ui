import { MultiSelect } from "@/components/arc/multi-select/multi-select"

const options = [
  { value: "bug", label: "Bug" },
  { value: "docs", label: "Docs" },
]

export default function MultiSelectStatesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <MultiSelect label="Labels" placeholder="Add labels" options={options} />
      <MultiSelect
        label="Locked labels"
        disabled
        defaultValue={["docs"]}
        options={options}
      />
    </div>
  )
}
