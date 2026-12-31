"use client"

import { SendButton } from "@/components/beui/send-button"
import { toast } from "@/components/ui/toast"

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export default function SendButtonFailsDemo() {
  return (
    <SendButton
      onSend={async () => {
        await wait(1200)
        toast.error("The message didn't go", { description: "Check the connection and send it again." })
        // Throwing brings the plane back, ready for another try.
        throw new Error("offline")
      }}
    />
  )
}
