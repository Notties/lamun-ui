"use client"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

function exportPage() {
  return new Promise((resolve) => setTimeout(resolve, 1500))
}

export default function SonnerDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button variant="outline" onClick={() => toast("Page moved to Marketing")}>
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success("Link copied to clipboard")}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.info("3 new comments")}>
        Info
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.warning("You're offline", {
            description: "Changes will sync when you reconnect.",
          })
        }
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.error("Couldn't publish the page", {
            description: "The connection dropped halfway.",
            action: { label: "Try again", onClick: () => toast.success("Page published") },
          })
        }
      >
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.promise(exportPage(), {
            loading: "Exporting…",
            success: "Export ready",
            error: "Export failed",
          })
        }
      >
        Promise
      </Button>
    </div>
  )
}
