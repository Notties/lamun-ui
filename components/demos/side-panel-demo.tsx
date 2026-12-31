"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  SidePanel,
  SidePanelContent,
  SidePanelFooter,
  SidePanelHeader,
  SidePanelProvider,
  SidePanelSection,
  SidePanelTitle,
  SidePanelTrigger,
  useSidePanel,
} from "@/components/ui/side-panel"

const orders = [
  {
    id: "ORD-1042",
    customer: "Nok Srisai",
    address: "88/12 Rama 9 Road, Bangkok 10310",
    lines: ["2 × Receipt printer", "1 × Paper roll, box of 50"],
    total: "฿13,963.50",
  },
  {
    id: "ORD-1041",
    customer: "Maya Chen",
    address: "14 Nimman Road, Chiang Mai 50200",
    lines: ["1 × Barcode scanner"],
    total: "฿2,490.00",
  },
  {
    id: "ORD-1040",
    customer: "Tom Rivera",
    address: "5 Beach Road, Phuket 83000",
    lines: ["3 × Label roll", "1 × Cash drawer", "1 × Stand"],
    total: "฿4,215.00",
  },
]

export default function SidePanelDemo() {
  return (
    <div className="flex h-[464px] w-full overflow-hidden rounded-lg bg-background text-sm ring-1 ring-border">
      {/* The frame is small, so the page and the panel may be too. */}
      <SidePanelProvider
        defaultWidth={272}
        minWidth={240}
        maxWidth={320}
        pageMinWidth={256}
        keyboardShortcut={false}
      >
        <Orders />
      </SidePanelProvider>
    </div>
  )
}

function Orders() {
  const { open, setOpen } = useSidePanel()
  const [order, setOrder] = React.useState(orders[0])
  const [sent, setSent] = React.useState(["ORD-1040"])
  const isSent = sent.includes(order.id)

  return (
    <>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b pr-4 pl-5">
          <p className="truncate text-lead font-medium">Orders</p>
          <SidePanelTrigger aria-label="Order details" />
        </div>
        <ul className="flex flex-col gap-0.5 p-2">
          {orders.map((entry) => (
            <li key={entry.id}>
              <button
                type="button"
                aria-pressed={open && entry === order}
                onClick={() => {
                  setOrder(entry)
                  setOpen(true)
                }}
                className="flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left hover:bg-accent aria-pressed:bg-accent"
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium">{entry.customer}</span>
                  <span className="text-xs text-muted-foreground">{entry.id}</span>
                </span>
                <Badge variant={sent.includes(entry.id) ? "success" : "warning"}>
                  {sent.includes(entry.id) ? "Sent" : "To pack"}
                </Badge>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Right after the page, inside the same provider. */}
      <SidePanel label="Order details">
        <SidePanelHeader>
          <SidePanelTitle>{order.id}</SidePanelTitle>
        </SidePanelHeader>
        <SidePanelContent>
          <SidePanelSection title="Send to">
            {order.customer}
            <span className="block text-muted-foreground">{order.address}</span>
          </SidePanelSection>
          <SidePanelSection title="In the box" note={order.lines.length}>
            <ul className="flex flex-col gap-1">
              {order.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </SidePanelSection>
          <SidePanelSection title="Paid">
            <span className="tabular-nums">{order.total}</span>
          </SidePanelSection>
        </SidePanelContent>
        <SidePanelFooter>
          <Button
            className="flex-1"
            disabled={isSent}
            onClick={() => setSent((all) => [...all, order.id])}
          >
            {isSent ? "Sent" : "Mark as sent"}
          </Button>
        </SidePanelFooter>
      </SidePanel>
    </>
  )
}
