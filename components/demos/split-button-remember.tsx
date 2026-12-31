"use client"

import * as React from "react"
import { DownloadMinimalisticIcon } from "@solar-icons/react/linear"

import { SplitButton } from "@/components/arc/split-button/split-button"

const formats = ["PDF", "CSV", "Excel"]

export default function SplitButtonRememberDemo() {
  const [format, setFormat] = React.useState("PDF")

  return (
    <SplitButton
      label={`Export as ${format}`}
      icon={<DownloadMinimalisticIcon className="size-4" />}
      onClick={() => {}}
      actions={formats
        .filter((name) => name !== format)
        .map((name) => ({ label: `Export as ${name}`, onSelect: () => setFormat(name) }))}
    />
  )
}
