"use client"

import { OnboardingChecklist } from "@/components/arc/onboarding-checklist/onboarding-checklist"

export default function OnboardingChecklistFreshDemo() {
  return (
    <div className="w-full max-w-md">
      <OnboardingChecklist
        title="Open your shop"
        steps={[
          {
            id: "product",
            title: "Add a product",
            description: "A photo and a price are enough.",
            actionLabel: "Add",
            onAction: () => {},
          },
          {
            id: "bank",
            title: "Connect a bank account",
            actionLabel: "Connect",
            onAction: () => {},
          },
        ]}
      />
    </div>
  )
}
