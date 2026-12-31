import { Input } from "@/components/ui/input"

export default function InputTypesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Input type="email" placeholder="name@company.com" aria-label="Email" />
      <Input type="number" defaultValue={12} aria-label="Quantity" />
      <Input type="date" defaultValue="2026-10-14" aria-label="Date" />
      <Input type="file" aria-label="Attachment" />
    </div>
  )
}
