import { AnnouncementBar } from "@/components/arc/announcement-bar/announcement-bar"

export default function AnnouncementBarDemo() {
  return (
    <div className="w-full">
      <AnnouncementBar
        messages={[
          {
            id: "launch",
            message: "Workflows are now in beta.",
            action: { label: "Read more", href: "#announcement-bar" },
          },
          {
            id: "sale",
            message: "30% off annual plans this week.",
            action: { label: "See plans", href: "#announcement-bar" },
          },
        ]}
      />
    </div>
  )
}
