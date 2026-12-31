"use client"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function SonnerShortcutDemo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.undo("Conversation archived", {
          seconds: 10,
          shortcut: true,
          undone: "Conversation back in your inbox",
          onUndo: () => {},
        })
      }
    >
      Archive
    </Button>
  )
}
