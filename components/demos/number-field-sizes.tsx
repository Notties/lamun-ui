import { NumberField } from "@/components/arc/number-field/number-field"

export default function NumberFieldSizesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <NumberField size="sm" label="Small" defaultValue={2} />
      <NumberField size="md" label="Medium" defaultValue={2} />
      <NumberField size="lg" label="Large" defaultValue={2} />
    </div>
  )
}
