import { Stepper } from "@/components/arc/stepper/stepper"

const steps = [
  { id: "cart", label: "Cart" },
  { id: "address", label: "Address" },
  { id: "pay", label: "Payment" },
]

export default function StepperCompactDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <Stepper label="Compact" compact current={1} steps={steps} />
      <Stepper label="Finished" current={3} steps={steps} completeLabel="Order placed" />
    </div>
  )
}
