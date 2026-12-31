import { ShortcutList } from "@/components/arc/shortcut-recorder/shortcut-recorder"

const groups = [
  {
    label: "Orders",
    items: [
      { label: "New order", shortcut: "alt+n" },
      { label: "Print the bill", shortcut: "mod+p", keywords: "receipt" },
      { label: "Take payment", shortcut: "mod+enter" },
    ],
  },
  {
    label: "Moving around",
    items: [
      { label: "Search", shortcut: "mod+k" },
      { label: "Next tab", shortcut: "ctrl+tab" },
      { label: "Previous tab", shortcut: "ctrl+shift+tab" },
    ],
  },
]

export default function ShortcutRecorderListDemo() {
  return (
    <div className="w-full max-w-sm">
      <ShortcutList groups={groups} searchPlaceholder="Find a shortcut" />
    </div>
  )
}
