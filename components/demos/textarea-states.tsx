import { Textarea } from "@/components/ui/textarea"

export default function TextareaStatesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Textarea
        defaultValue="The export button does nothing on Safari."
        aria-label="Filled"
      />
      <Textarea defaultValue="Hi" aria-label="Invalid" aria-invalid />
      <Textarea placeholder="Comments are closed" aria-label="Disabled" disabled />
    </div>
  )
}
