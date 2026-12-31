import { KbdGroup } from "@/components/ui/kbd"

const shortcuts = [
  { label: "Search", keys: ["mod", "K"] },
  { label: "New page", keys: ["mod", "N"] },
  { label: "Undo", keys: ["mod", "Z"] },
  { label: "Move a block up", keys: ["alt", "↑"] },
]

export default function KbdMenuDemo() {
  return (
    <dl className="flex w-full max-w-xs flex-col divide-y divide-border rounded-lg bg-card px-3 text-sm ring-1 ring-border">
      {shortcuts.map((shortcut) => (
        <div key={shortcut.label} className="flex items-center justify-between py-2.5">
          <dt>{shortcut.label}</dt>
          <dd>
            <KbdGroup keys={shortcut.keys} />
          </dd>
        </div>
      ))}
    </dl>
  )
}
