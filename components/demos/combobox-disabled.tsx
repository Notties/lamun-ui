import { Combobox } from "@/components/arc/combobox/combobox"

export default function ComboboxDisabledDemo() {
  return (
    <div className="w-full max-w-xs">
      <Combobox
        label="Time zone"
        disabled
        defaultValue="ict"
        options={[{ value: "ict", label: "Indochina" }]}
      />
    </div>
  )
}
