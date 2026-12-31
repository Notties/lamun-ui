import { MoneyInput } from "@/components/arc/money-input/money-input"

const drinks = [
  { name: "Iced latte", price: 6500 },
  { name: "Black tea", price: 4500 },
]

export default function MoneyInputRowsDemo() {
  return (
    <div className="w-full max-w-sm divide-y rounded-lg ring-1 ring-border">
      {drinks.map(({ name, price }) => (
        <div
          key={name}
          className="flex items-center justify-between gap-6 px-4 py-2 text-sm"
        >
          {name}
          <MoneyInput
            hideLabel
            label={`Price of ${name}`}
            className="w-40"
            defaultCurrency="THB"
            currencies={["THB"]}
            defaultValue={price}
            step={500}
            quickAdd={[]}
          />
        </div>
      ))}
    </div>
  )
}
