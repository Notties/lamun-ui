import { MoneyInput } from "@/components/arc/money-input/money-input"

export default function MoneyInputDisabledDemo() {
  return (
    <div className="w-full max-w-xs">
      <MoneyInput label="Total" defaultValue={128400} disabled quickAdd={[]} />
    </div>
  )
}
