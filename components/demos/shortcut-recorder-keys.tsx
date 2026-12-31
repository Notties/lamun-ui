import {
  ShortcutKbd,
  ShortcutKeys,
} from "@/components/arc/shortcut-recorder/shortcut-recorder"

export default function ShortcutRecorderKeysDemo() {
  return (
    <div className="grid grid-cols-[auto_auto] items-center gap-x-8 gap-y-4 text-sm sm:grid-cols-[auto_auto_auto]">
      <span className="text-muted-foreground">Mac</span>
      <ShortcutKeys shortcut="mod+shift+p" platform="mac" />
      <span className="max-sm:col-start-2">
        <ShortcutKeys shortcut="mod+shift+p" platform="mac" size="sm" />
      </span>
      <span className="text-muted-foreground">Windows</span>
      <ShortcutKeys shortcut="mod+shift+p" platform="other" />
      <span className="max-sm:col-start-2">
        <ShortcutKeys shortcut="mod+shift+p" platform="other" size="sm" />
      </span>
      <span className="text-muted-foreground">Held down</span>
      <ShortcutKeys
        shortcut="mod+shift+p"
        platform="other"
        pressed={new Set(["ctrl", "shift"])}
      />
      <span className="max-sm:col-start-2">
        <ShortcutKbd size="sm" pressed>
          P
        </ShortcutKbd>
      </span>
    </div>
  )
}
