import { Textarea } from "@/components/ui/textarea"

export default function TextareaGrowDemo() {
  return (
    <Textarea
      className="max-h-40 min-h-16 max-w-sm"
      aria-label="Note"
      defaultValue={
        "Leave the box with the guard at gate 2.\nCall when you arrive.\nThe lift is on the left."
      }
    />
  )
}
