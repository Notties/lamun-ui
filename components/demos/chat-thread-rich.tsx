import { ChatThread } from "@/components/arc/chat-thread/chat-thread"

export default function ChatThreadRichDemo() {
  return (
    <div className="h-105 w-full max-w-lg">
      <ChatThread
        label="Launch chat"
        currentUserId="me"
        participants={[
          { id: "me", name: "Alex Rivera" },
          { id: "maya", name: "Maya Chen" },
        ]}
        typing={["maya"]}
        defaultMessages={[
          {
            id: "r1",
            authorId: "maya",
            text: "The new page is live!",
            createdAt: "2026-09-23T09:12:00Z",
            reactions: [
              { emoji: "🎉", count: 3, mine: true },
              { emoji: "❤️", count: 1 },
            ],
          },
          {
            id: "r2",
            authorId: "maya",
            createdAt: "2026-09-23T09:12:30Z",
            attachments: [
              { id: "f1", name: "launch-plan.pdf", kind: "file", size: 482000 },
            ],
          },
          {
            id: "r3",
            authorId: "me",
            text: "Sending the update to everyone now",
            createdAt: "2026-09-23T09:14:00Z",
            status: "failed",
          },
        ]}
      />
    </div>
  )
}
