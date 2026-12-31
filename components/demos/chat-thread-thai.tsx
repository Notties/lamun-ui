"use client"

import { ChatThread } from "@/components/arc/chat-thread/chat-thread"

export default function ChatThreadThaiDemo() {
  return (
    <div className="h-96 w-full max-w-md">
      <ChatThread
        label="แชตกับลูกค้า"
        locale="th-TH"
        currentUserId="me"
        placeholder="พิมพ์ข้อความ"
        accept="image/*"
        labels={{
          send: "ส่ง",
          attach: "แนบรูป",
          sent: "ส่งแล้ว",
          delivered: "ถึงแล้ว",
          read: "อ่านแล้ว",
          failed: "ส่งไม่ได้",
          retry: "ส่งใหม่",
          typing: (names) => `${names.join(", ")} กำลังพิมพ์`,
          addReaction: "ใส่ความรู้สึก",
          jumpToLatest: "ไปข้อความล่าสุด",
        }}
        participants={[
          { id: "me", name: "ร้านเครื่องเขียน" },
          { id: "nok", name: "นก สุดา" },
        ]}
        defaultMessages={[
          {
            id: "t1",
            authorId: "nok",
            text: "สวัสดีค่ะ กระดาษ A4 ยังมีไหมคะ",
            createdAt: "2026-10-13T03:20:00Z",
          },
          {
            id: "t2",
            authorId: "me",
            text: "มีครับ รีมละ 125 บาท สั่งครบ 10 รีมส่งฟรี",
            createdAt: "2026-10-13T03:24:00Z",
            status: "read",
          },
          {
            id: "t3",
            authorId: "nok",
            text: "เอา 12 รีมเลยค่ะ",
            createdAt: "2026-10-14T02:10:00Z",
            reactions: [{ emoji: "🎉", count: 1, mine: true }],
          },
          {
            id: "t4",
            authorId: "me",
            text: "รับทราบครับ พรุ่งนี้เช้าถึง",
            createdAt: "2026-10-14T02:12:00Z",
            status: "delivered",
          },
        ]}
      />
    </div>
  )
}
