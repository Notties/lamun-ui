"use client"

import { OnboardingChecklist } from "@/components/arc/onboarding-checklist/onboarding-checklist"

export default function OnboardingChecklistDemo() {
  return (
    <div className="w-full max-w-md">
      <OnboardingChecklist
        title="Set up your workspace"
        defaultCompleted={["profile"]}
        steps={[
          { id: "profile", title: "Add a profile photo" },
          {
            id: "invite",
            title: "Invite your team",
            description: "Work goes faster together.",
            actionLabel: "Invite",
            onAction: () => {},
          },
          {
            id: "connect",
            title: "Connect GitHub",
            description: "Sync issues and pull requests.",
            actionLabel: "Connect",
            onAction: () => {},
          },
        ]}
      />
    </div>
  )
}
