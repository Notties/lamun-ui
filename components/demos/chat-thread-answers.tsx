"use client"

import * as React from "react"

import {
  type ChatDraft,
  type ChatMessage,
  ChatThread,
} from "@/components/arc/chat-thread/chat-thread"

const start: ChatMessage[] = [
  {
    id: "h1",
    authorId: "shop",
    text: "Hi! Ask me about opening hours or your order.",
    createdAt: "2026-10-14T03:02:00Z",
  },
]

export default function ChatThreadAnswersDemo() {
  const [messages, setMessages] = React.useState(start)
  const [typing, setTyping] = React.useState<string[]>([])
  const send = ({ text }: ChatDraft) => {
    const add = (authorId: string, words: string) =>
      setMessages((all) => [
        ...all,
        {
          id: `h${all.length + 1}`,
          authorId,
          text: words,
          createdAt: new Date().toISOString(),
          status: authorId === "me" ? "read" : undefined,
        },
      ])
    add("me", text)
    setTyping(["shop"])
    setTimeout(() => {
      setTyping([])
      add(
        "shop",
        /open|hour|time/i.test(text)
          ? "We're open 10:00 to 20:00, every day."
          : "Let me check that and come back to you."
      )
    }, 1600)
  }

  return (
    <div className="h-96 w-full max-w-md">
      <ChatThread
        label="Shop chat"
        currentUserId="me"
        participants={[
          { id: "me", name: "You" },
          { id: "shop", name: "Harbour Shop" },
        ]}
        messages={messages}
        typing={typing}
        onSend={send}
        allowAttachments={false}
        placeholder="When are you open?"
      />
    </div>
  )
}
