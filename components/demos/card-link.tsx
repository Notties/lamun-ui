"use client"

import { CardIcon, PrinterIcon } from "@solar-icons/react/linear"

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const guides = [
  {
    title: "Set up a printer",
    text: "Paper, network and a test page.",
    icon: PrinterIcon,
  },
  {
    title: "Take card payments",
    text: "Connect the reader in 5 minutes.",
    icon: CardIcon,
  },
]

export default function CardLinkDemo() {
  return (
    <div className="grid w-full max-w-lg gap-3 sm:grid-cols-2">
      {guides.map(({ title, text, icon: Icon }) => (
        <Card
          key={title}
          size="sm"
          className="relative transition-shadow hover:ring-control-hover-border"
        >
          <CardHeader>
            <Icon className="mb-2 size-5 text-icon" />
            <CardTitle className="text-sm">
              <a href="#guide" className="after:absolute after:inset-0 after:rounded-lg">
                {title}
              </a>
            </CardTitle>
            <CardDescription>{text}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  )
}
