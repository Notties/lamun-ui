"use client"

import { SplitButton } from "@/components/arc/split-button/split-button"

export default function SplitButtonDemo() {
  return (
    <SplitButton
      label="Merge pull request"
      onClick={() => {}}
      actions={[
        { label: "Squash and merge", onSelect: () => {} },
        { label: "Rebase and merge", onSelect: () => {} },
        { label: "Close pull request", onSelect: () => {}, destructive: true },
      ]}
    />
  )
}
