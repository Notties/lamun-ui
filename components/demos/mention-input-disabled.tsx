import { MentionInput } from "@/components/arc/mention-input/mention-input"

export default function MentionInputDisabledDemo() {
  return (
    <div className="w-full max-w-md">
      <MentionInput
        aria-label="Closed thread"
        placeholder="This thread is closed"
        disabled
      />
    </div>
  )
}
