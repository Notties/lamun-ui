import { CheckIcon } from "@solar-icons/react/linear"

import { ActionSwap } from "@/components/arc/action-swap/action-swap"

export default function ActionSwapStepsDemo() {
  return (
    <ActionSwap
      states={[
        { id: "new", label: "Start cooking", tone: "accent" },
        { id: "cooking", label: "Mark as ready", tone: "warning" },
        {
          id: "ready",
          label: "Ready to pick up",
          icon: <CheckIcon className="size-4" />,
          tone: "success",
        },
      ]}
    />
  )
}
