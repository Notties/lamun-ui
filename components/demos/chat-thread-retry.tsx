"use client"

import * as React from "react"

import { type ChatMessage, ChatThread } from "@/components/arc/chat-thread/chat-thread"

const start: ChatMessage[] = [
  {
    id: "s1",
    authorId: "sam",
    text: "Where should the driver park?",
    createdAt: "2026-10-14T03:02:00Z",
  },
  {
    id: "s2",
    authorId: "me",
    text: "Behind the shop, gate 2.",
    createdAt: "2026-10-14T03:04:00Z",
    status: "failed",
  },
]

export default function ChatThreadRetryDemo() {
  const [messages, setMessages] = React.useState(start)
  const mark = (id: string, status: ChatMessage["status"]) =>
    setMessages((all) =>
      all.map((message) => (message.id === id ? { ...message, status } : message))
    )

  return (
    <div className="h-60 w-full max-w-md">
      <ChatThread
        label="Driver chat"
        currentUserId="me"
        participants={[
          { id: "me", name: "Alex Rivera" },
          { id: "sam", name: "Sam Lee" },
        ]}
        messages={messages}
        reactions={["👍", "🙏", "👀"]}
        onRetry={(id) => {
          mark(id, "sending")
          setTimeout(() => mark(id, "delivered"), 1200)
        }}
        onReact={(id, emoji) =>
          setMessages((all) =>
            all.map((message) =>
              message.id === id
                ? {
                    ...message,
                    reactions: message.reactions?.length
                      ? []
                      : [{ emoji, count: 1, mine: true }],
                  }
                : message
            )
          )
        }
        composer={false}
      />
    </div>
  )
}
