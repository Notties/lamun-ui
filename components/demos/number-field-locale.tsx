import { NumberField } from "@/components/arc/number-field/number-field"

export default function NumberFieldLocaleDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <NumberField
        label="Thailand"
        locale="th-TH"
        defaultValue={12500.5}
        step={100}
        formatOptions={{ minimumFractionDigits: 2 }}
      />
      <NumberField
        label="Germany"
        locale="de-DE"
        defaultValue={12500.5}
        step={100}
        formatOptions={{ minimumFractionDigits: 2 }}
      />
    </div>
  )
}
