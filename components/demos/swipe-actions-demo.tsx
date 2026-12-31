"use client"

import * as React from "react"
import { ArchiveIcon, InboxUnreadIcon } from "@solar-icons/react/linear"

import { SwipeActions, SwipeActionsRow } from "@/components/arc/swipe-actions/swipe-actions"

const inbox = [
  { id: "1", subject: "Invoice for October", from: "Billing" },
  { id: "2", subject: "Design review moved to 3pm", from: "Maya Chen" },
  { id: "3", subject: "ขอใบเสนอราคา 200 ชุด", from: "ฝ่ายจัดซื้อ" },
]

export default function SwipeActionsDemo() {
  const [messages, setMessages] = React.useState(inbox)

  return (
    <div className="w-full max-w-md">
      <SwipeActions label="Inbox">
        {messages.map((message) => (
          <SwipeActionsRow
            key={message.id}
            label={message.subject}
            leading={[
              {
                label: "Unread",
                icon: <InboxUnreadIcon className="size-4.5" />,
                tone: "accent",
                keepRow: true,
                onSelect: () => {},
              },
            ]}
            trailing={[
              {
                label: "Archive",
                icon: <ArchiveIcon className="size-4.5" />,
                tone: "danger",
                onSelect: () =>
                  setMessages((all) => all.filter((entry) => entry.id !== message.id)),
              },
            ]}
          >
            <div className="px-4 py-3 text-sm">
              <p className="font-medium">{message.subject}</p>
              <p className="text-muted-foreground">{message.from}</p>
            </div>
          </SwipeActionsRow>
        ))}
      </SwipeActions>
    </div>
  )
}
