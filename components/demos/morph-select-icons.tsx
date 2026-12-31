import { ChatRoundIcon, LetterIcon, PhoneIcon } from "@solar-icons/react/linear"

import { MorphSelect } from "@/components/arc/morph-select/morph-select"

export default function MorphSelectIconsDemo() {
  return (
    <div className="w-full max-w-xs">
      <MorphSelect
        label="Send with"
        searchable
        searchPlaceholder="Find a way to send"
        placeholder="Choose one"
        items={[
          { value: "mail", label: "Email", icon: <LetterIcon className="size-4" /> },
          { value: "chat", label: "Chat", icon: <ChatRoundIcon className="size-4" /> },
          {
            value: "phone",
            label: "Text message",
            icon: <PhoneIcon className="size-4" />,
            disabled: true,
            meta: "Add a number",
          },
        ]}
      />
    </div>
  )
}
