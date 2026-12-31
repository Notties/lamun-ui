import { AnnouncementBar } from "@/components/arc/announcement-bar/announcement-bar"

export default function AnnouncementBarControlsDemo() {
  return (
    <div className="w-full">
      <AnnouncementBar
        label="News"
        controls
        autoPlay={false}
        messages={[
          { id: "a", message: "ปิดปรับปรุงระบบวันเสาร์ 22:00 ถึง 23:00" },
          { id: "b", message: "Exports are now twice as fast." },
        ]}
      />
    </div>
  )
}
