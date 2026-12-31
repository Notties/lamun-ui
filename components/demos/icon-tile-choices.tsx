"use client"

import * as React from "react"
import { BugIcon, ChatSquareIcon, LockKeyholeMinimalisticIcon, QuestionCircleIcon } from "@solar-icons/react/bold"

import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "@/components/ui/field"
import { IconTile } from "@/components/ui/icon-tile"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const topics = [
  { value: "broken", name: "Something’s broken", about: "It stops, or shows an error", icon: BugIcon, tone: "red" },
  { value: "access", name: "I can’t get in", about: "A page or a file is locked", icon: LockKeyholeMinimalisticIcon, tone: "purple" },
  { value: "how", name: "How do I…?", about: "Not sure where to click", icon: QuestionCircleIcon, tone: "blue" },
  { value: "idea", name: "I have an idea", about: "It could work better", icon: ChatSquareIcon, tone: "green" },
] as const

export default function IconTileChoicesDemo() {
  const id = React.useId()

  return (
    <RadioGroup defaultValue="broken" aria-label="What is it about?" className="w-full max-w-lg gap-2 sm:grid-cols-2">
      {topics.map((topic) => (
        <FieldLabel key={topic.value} htmlFor={`${id}-${topic.value}`} className="cursor-pointer bg-card *:data-[slot=field]:p-3">
          <Field orientation="horizontal" className="items-center gap-2.5">
            <IconTile tone={topic.tone}>
              <topic.icon />
            </IconTile>
            <FieldContent className="min-w-0 gap-0">
              <FieldTitle>{topic.name}</FieldTitle>
              <FieldDescription>{topic.about}</FieldDescription>
            </FieldContent>
            <RadioGroupItem id={`${id}-${topic.value}`} value={topic.value} />
          </Field>
        </FieldLabel>
      ))}
    </RadioGroup>
  )
}
