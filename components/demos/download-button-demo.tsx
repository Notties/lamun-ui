"use client"

import { DownloadButton } from "@/components/beui/download-button"

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export default function DownloadButtonDemo() {
  return (
    <DownloadButton
      onDownload={async (report) => {
        for (const progress of [0.12, 0.3, 0.46, 0.7, 0.88, 1]) {
          await wait(350)
          report(progress)
        }
      }}
    />
  )
}
