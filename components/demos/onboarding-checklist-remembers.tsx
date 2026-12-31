"use client"

import * as React from "react"

import { OnboardingChecklist } from "@/components/arc/onboarding-checklist/onboarding-checklist"

const steps = [
  {
    id: "logo",
    title: "Add your logo",
    description: "A square picture works best.",
    actionLabel: "Add",
    onAction: () => {},
  },
  { id: "product", title: "Add a product", actionLabel: "Add", onAction: () => {} },
  {
    id: "bank",
    title: "Connect a bank account",
    actionLabel: "Connect",
    onAction: () => {},
  },
  { id: "share", title: "Share your shop", actionLabel: "Share", onAction: () => {} },
]

export default function OnboardingChecklistRemembersDemo() {
  const [done, setDone] = React.useState(["logo"])
  const [hidden, setHidden] = React.useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <OnboardingChecklist
        title="Open your shop"
        steps={steps}
        defaultCompleted={["logo"]}
        onCompletedChange={setDone}
        onHiddenChange={setHidden}
      />
      <p className="text-sm text-muted-foreground" role="status">
        {done.length} of {steps.length} saved{hidden && ", tucked away for now"}
      </p>
    </div>
  )
}
