"use client"

import { SendButton } from "@/components/beui/send-button"

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export default function SendButtonDemo() {
  return <SendButton onSend={() => wait(1200)} />
}
