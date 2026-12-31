import { NumberField } from "@/components/arc/number-field/number-field"

export default function NumberFieldDecimalsDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <NumberField
        label="Price"
        prefix="฿"
        step={0.25}
        defaultValue={129.5}
        formatOptions={{ minimumFractionDigits: 2 }}
      />
      <NumberField
        label="Discount"
        suffix="%"
        max={50}
        defaultValue={50}
        description="At most 50%"
      />
      <NumberField label="Locked" defaultValue={8} disabled />
    </div>
  )
}
