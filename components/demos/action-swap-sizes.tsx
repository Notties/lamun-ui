import { ActionSwap } from "@/components/arc/action-swap/action-swap"

const states = [
  { id: "off", label: "Subscribe" },
  { id: "on", label: "Subscribed", tone: "accent" as const },
]

export default function ActionSwapSizesDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <ActionSwap size="sm" states={states} />
      <ActionSwap size="md" states={states} />
      <ActionSwap size="lg" states={states} />
    </div>
  )
}
