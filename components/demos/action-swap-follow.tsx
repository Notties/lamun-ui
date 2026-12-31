import { AddIcon, CheckIcon } from "@solar-icons/react/linear"

import { ActionSwap } from "@/components/arc/action-swap/action-swap"

export default function ActionSwapFollowDemo() {
  return (
    <ActionSwap
      states={[
        { id: "off", label: "Follow", icon: <AddIcon className="size-4" /> },
        {
          id: "on",
          label: "Following",
          icon: <CheckIcon className="size-4" />,
          tone: "quiet",
        },
      ]}
    />
  )
}
