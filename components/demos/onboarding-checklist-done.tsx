import { OnboardingChecklist } from "@/components/arc/onboarding-checklist/onboarding-checklist"

export default function OnboardingChecklistDoneDemo() {
  return (
    <div className="w-full max-w-md">
      <OnboardingChecklist
        title="Get started"
        doneTitle="Your shop is ready"
        defaultCompleted={["name", "product"]}
        steps={[
          { id: "name", title: "Name your shop" },
          { id: "product", title: "Add a product" },
        ]}
      />
    </div>
  )
}
