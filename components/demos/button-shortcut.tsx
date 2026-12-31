import { Button } from "@/components/ui/button"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function ButtonShortcutDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>
        Save
        <KbdGroup keys={["mod", "S"]} />
      </Button>
      <Button variant="outline">
        Find
        <KbdGroup keys={["mod", "F"]} />
      </Button>
      <Button variant="ghost">
        Help<Kbd>?</Kbd>
      </Button>
    </div>
  )
}
