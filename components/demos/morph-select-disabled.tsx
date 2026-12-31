import { MorphSelect } from "@/components/arc/morph-select/morph-select"

export default function MorphSelectDisabledDemo() {
  return (
    <div className="w-full max-w-xs">
      <MorphSelect
        label="Plan"
        disabled
        defaultValue="team"
        items={[{ value: "team", label: "Team" }]}
      />
    </div>
  )
}
