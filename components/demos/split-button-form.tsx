"use client"

import { AddIcon, DocumentTextIcon } from "@solar-icons/react/linear"

import { SplitButton } from "@/components/arc/split-button/split-button"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SplitButtonFormDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 rounded-lg bg-card p-4 ring-1 ring-border">
      <Input aria-label="Product name" defaultValue="Paper roll, 80 mm" />
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost">Cancel</Button>
        <SplitButton
          label="Save"
          onClick={() => {}}
          actions={[
            { label: "Save and add another", icon: <AddIcon className="size-4" /> },
            { label: "Save as a draft", icon: <DocumentTextIcon className="size-4" /> },
          ]}
        />
      </div>
    </div>
  )
}
