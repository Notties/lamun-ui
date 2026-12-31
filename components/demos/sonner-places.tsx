"use client"

import { Button } from "@/components/ui/button"
import { toast, Toaster } from "@/components/ui/toast"

const places = ["bottom-left", "bottom-center", "bottom-right"] as const

export default function SonnerPlacesDemo() {
  return (
    <div className="relative flex h-56 w-full items-start justify-center gap-2 pt-4">
      {places.map((position) => (
        <Button
          key={position}
          size="sm"
          variant="outline"
          onClick={() => toast("Order 1042 was paid", { id: position, toasterId: position })}
        >
          {position.replace("bottom-", "")}
        </Button>
      ))}
      {/* An app has one of these, in its layout. */}
      {places.map((position) => (
        <Toaster key={position} id={position} position={position} contained label={`Notifications, ${position}`} className="max-w-60" />
      ))}
    </div>
  )
}
