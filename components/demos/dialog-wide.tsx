"use client"

import * as React from "react"
import { CardIcon, SettingsIcon, UsersGroupRoundedIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const sections = {
  General: { icon: SettingsIcon, text: "Name, language and time zone." },
  People: { icon: UsersGroupRoundedIcon, text: "Who has access, and what they can do." },
  Billing: { icon: CardIcon, text: "Your plan, cards and invoices." },
}
type Section = keyof typeof sections

export default function DialogWideDemo() {
  const [section, setSection] = React.useState<Section>("General")

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open settings</Button>
      </DialogTrigger>
      <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-2xl">
        <div className="grid pop-inside sm:grid-cols-[11rem_1fr]">
          <nav className="flex gap-1 border-b bg-sidebar p-3 sm:min-h-80 sm:flex-col sm:border-r sm:border-b-0">
            {(Object.keys(sections) as Section[]).map((name) => {
              const { icon: Icon } = sections[name]
              return (
                <Button
                  key={name}
                  size="sm"
                  variant={name === section ? "secondary" : "ghost"}
                  className="justify-start"
                  aria-current={name === section}
                  onClick={() => setSection(name)}
                >
                  <Icon data-icon="inline-start" />
                  {name}
                </Button>
              )
            })}
          </nav>
          <div className="p-6">
            <DialogTitle>{section}</DialogTitle>
            <DialogDescription className="mt-1">
              {sections[section].text}
            </DialogDescription>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
