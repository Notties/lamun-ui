import { ChatThread } from "@/components/arc/chat-thread/chat-thread"

export default function ChatThreadReadingDemo() {
  return (
    <div className="h-64 w-full max-w-lg">
      <ChatThread
        label="Archived chat"
        composer={false}
        currentUserId="me"
        participants={[
          { id: "me", name: "Alex Rivera" },
          { id: "sam", name: "Sam Lee" },
        ]}
        defaultMessages={[
          {
            id: "a1",
            authorId: "sam",
            text: "Thanks for the help last week.",
            createdAt: "2026-08-03T04:12:00Z",
          },
          {
            id: "a2",
            authorId: "me",
            text: "Any time.",
            createdAt: "2026-08-03T04:20:00Z",
            status: "read",
          },
        ]}
      />
    </div>
  )
}
