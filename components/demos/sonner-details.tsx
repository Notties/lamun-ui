"use client"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function SonnerDetailsDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button
        variant="outline"
        onClick={() => toast("Meeting moved", { description: "Friday, October 16 at 10:00" })}
      >
        With details
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.error("Payment declined", {
            description: "Try another card.",
            action: { label: "Retry", onClick: () => toast.success("Payment received") },
          })
        }
      >
        With a button
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.warning("Session ends soon", {
            duration: Infinity,
            description: "It stays until you close it.",
          })
        }
      >
        Stays open
      </Button>
    </div>
  )
}
