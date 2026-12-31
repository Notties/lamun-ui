import {
  TextBoldIcon,
  TextItalicIcon,
  UndoLeftIcon,
  UndoRightIcon,
} from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function SeparatorToolbarDemo() {
  return (
    <div className="flex items-center gap-1 rounded-lg p-1 ring-1 ring-border">
      <Button size="icon-sm" variant="ghost" aria-label="Bold">
        <TextBoldIcon />
      </Button>
      <Button size="icon-sm" variant="ghost" aria-label="Italic">
        <TextItalicIcon />
      </Button>
      <Separator orientation="vertical" className="mx-1 my-1.5" />
      <Button size="icon-sm" variant="ghost" aria-label="Undo">
        <UndoLeftIcon />
      </Button>
      <Button size="icon-sm" variant="ghost" aria-label="Redo">
        <UndoRightIcon />
      </Button>
      <Separator orientation="vertical" className="mx-1 my-1.5" />
      <Button size="sm" variant="ghost">
        Share
      </Button>
    </div>
  )
}
