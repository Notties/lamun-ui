"use client"

import { ActionButton } from "@/components/arc/action-button/action-button"

const invoices = [
  { id: "INV-1042", customer: "Northwind" },
  { id: "INV-1041", customer: "Sunrise Cafe" },
]
const send = () => new Promise<void>((resolve) => setTimeout(resolve, 1500))

export default function ActionButtonRowsDemo() {
  return (
    <ul className="w-full max-w-md divide-y rounded-lg bg-card ring-1 ring-border">
      {invoices.map((invoice) => (
        <li
          key={invoice.id}
          className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
        >
          <span>
            <span className="block font-medium">{invoice.customer}</span>
            <span className="text-muted-foreground">{invoice.id}</span>
          </span>
          <ActionButton
            label="Remind"
            pendingLabel="Sending"
            successLabel="Reminded"
            aria-label={`Remind ${invoice.customer}`}
            onAction={send}
          />
        </li>
      ))}
    </ul>
  )
}
