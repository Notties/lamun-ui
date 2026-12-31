import { MoneyInput } from "@/components/arc/money-input/money-input"

export default function MoneyInputStatesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <MoneyInput
        label="Transfer"
        defaultCurrency="THB"
        currencies={["THB"]}
        defaultValue={9000000}
        quickAdd={[]}
        error="Your balance is ฿48,200."
      />
      <MoneyInput
        label="Tip"
        defaultCurrency="USD"
        currencies={["USD"]}
        defaultValue={2000}
        min={0}
        max={20000}
        quickAdd={[5, 10]}
        description="Up to $200"
      />
    </div>
  )
}
