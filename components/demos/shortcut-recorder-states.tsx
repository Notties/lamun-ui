import { ShortcutRecorder } from "@/components/arc/shortcut-recorder/shortcut-recorder"

export default function ShortcutRecorderStatesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <ShortcutRecorder label="Open inbox" description="Press Record, then the keys." />
      <ShortcutRecorder label="Next item" requireModifier={false} defaultValue="j" />
      <ShortcutRecorder label="Save" defaultValue="mod+s" disabled />
    </div>
  )
}
