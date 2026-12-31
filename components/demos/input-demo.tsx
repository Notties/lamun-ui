import { Input } from "@/components/ui/input"

export default function InputDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Input placeholder="Workspace name" aria-label="Workspace name" />
      <Input defaultValue="Acme" aria-label="Filled" />
      <Input placeholder="Disabled" aria-label="Disabled" disabled />
      <Input defaultValue="finance@" aria-label="Invalid" aria-invalid />
    </div>
  )
}
