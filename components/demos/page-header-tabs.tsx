"use client"

import * as React from "react"
import { MagnifierIcon } from "@solar-icons/react/linear"

import { BadgeCount } from "@/components/ui/badge"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const pages = [
  {
    value: "open",
    label: "Open",
    count: 12,
    text: "12 orders are waiting to be packed.",
  },
  { value: "sent", label: "Sent", count: 48, text: "48 orders are on their way." },
  {
    value: "done",
    label: "Done",
    count: 320,
    text: "320 orders were delivered this month.",
  },
]

export default function PageHeaderTabsDemo() {
  const [query, setQuery] = React.useState("")

  return (
    <Tabs defaultValue="open" className="w-full gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h3 className="text-title font-heading">Orders</h3>
        <div className="w-full sm:w-56">
          <InputGroup>
            <InputGroupAddon>
              <MagnifierIcon />
            </InputGroupAddon>
            <InputGroupInput
              aria-label="Search orders"
              placeholder="Search orders"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </InputGroup>
        </div>
      </div>
      <TabsList>
        {pages.map((page) => (
          <TabsTrigger key={page.value} value={page.value}>
            {page.label}
            <BadgeCount className="max-sm:hidden">
              {page.count}
            </BadgeCount>
          </TabsTrigger>
        ))}
      </TabsList>
      {pages.map((page) => (
        <TabsContent
          key={page.value}
          value={page.value}
          className="text-sm text-muted-foreground"
        >
          {query
            ? `Looking for “${query}” in ${page.label.toLowerCase()} orders.`
            : page.text}
        </TabsContent>
      ))}
    </Tabs>
  )
}
