"use client"

import { ResendButton } from "@/components/beui/resend-button"

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export default function ResendButtonDemo() {
  return <ResendButton seconds={8} onResend={() => wait(1000)} />
}
