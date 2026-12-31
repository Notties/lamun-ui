import { Stepper } from "@/components/arc/stepper/stepper"

export default function StepperVerticalDemo() {
  return (
    <div className="w-full max-w-xs">
      <Stepper
        orientation="vertical"
        current={2}
        steps={[
          { id: "account", label: "Account", description: "maya@acme.example" },
          {
            id: "company",
            label: "Company",
            description: "Name and address",
            error: "The tax ID is missing",
          },
          { id: "invite", label: "Invite", description: "Add your team" },
        ]}
      />
    </div>
  )
}
