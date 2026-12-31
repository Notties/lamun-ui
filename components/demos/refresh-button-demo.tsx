"use client"

import { RefreshButton } from "@/components/beui/refresh-button"

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export default function RefreshButtonDemo() {
  return <RefreshButton onRefresh={() => wait(1600)} />
}
