import {
  ChatThread,
  type ChatMessage,
} from "@/components/arc/chat-thread/chat-thread"

const participants = [
  { id: "me", name: "Alex Rivera" },
  { id: "sam", name: "Sam Lee" },
]

const messages: ChatMessage[] = [
  {
    id: "m1",
    authorId: "sam",
    text: "Is the build green?",
    createdAt: "2026-09-23T09:12:00Z",
  },
  {
    id: "m2",
    authorId: "me",
    text: "Yes, shipping now.",
    createdAt: "2026-09-23T09:13:00Z",
    status: "delivered",
  },
  {
    id: "m3",
    authorId: "sam",
    text: "เยี่ยมเลย เดี๋ยวแจ้งทีมให้",
    createdAt: "2026-09-23T09:14:00Z",
  },
]

export default function ChatThreadDemo() {
  return (
    <div className="h-105 w-full max-w-lg">
      <ChatThread
        participants={participants}
        currentUserId="me"
        defaultMessages={messages}
        readBy={{ sam: "m2" }}
      />
    </div>
  )
}
